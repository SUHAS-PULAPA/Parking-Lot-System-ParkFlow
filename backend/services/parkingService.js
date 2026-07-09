const Ticket = require('../models/Ticket');
const Counter = require('../models/Counter');
const { LIMITS, FARE_RULES } = require('../constants/parking');

/**
 * Helper to get the prefix for a vehicle type's slots
 */
const getSlotPrefix = (vehicleType) => {
  switch (vehicleType) {
    case 'bike': return 'B';
    case 'car': return 'C';
    case 'truck': return 'T';
    default: return 'X';
  }
};

/**
 * Get next sequential ticket ID (atomic helper)
 */
const getNextTicketId = async () => {
  let counter = await Counter.findById('ticketId');
  if (!counter) {
    try {
      counter = new Counter({ _id: 'ticketId', seq: 1000 });
      await counter.save();
    } catch (err) {
      // Handle potential parallel write race condition by fetching again
      counter = await Counter.findById('ticketId');
    }
  }

  counter = await Counter.findByIdAndUpdate(
    'ticketId',
    { $inc: { seq: 1 } },
    { new: true }
  );
  return `TKT-${counter.seq}`;
};

/**
 * Get slot availability for all vehicle types
 */
const getAvailability = async () => {
  const result = {
    bike: { total: LIMITS.bike, available: LIMITS.bike },
    car: { total: LIMITS.car, available: LIMITS.car },
    truck: { total: LIMITS.truck, available: LIMITS.truck }
  };

  // Aggregate active parked vehicles by type
  const counts = await Ticket.aggregate([
    { $match: { status: 'parked' } },
    { $group: { _id: '$vehicleType', count: { $sum: 1 } } }
  ]);

  counts.forEach((item) => {
    const type = item._id;
    if (result[type]) {
      result[type].available = Math.max(0, result[type].total - item.count);
    }
  });

  return result;
};

/**
 * Park a vehicle
 */
const parkVehicle = async (vehicleNumber, vehicleType) => {
  const type = vehicleType.toLowerCase();
  const limit = LIMITS[type];
  if (!limit) {
    throw { status: 400, message: 'Invalid vehicle type' };
  }

  // Normalize vehicle number
  const formattedNumber = vehicleNumber.toUpperCase().replace(/\s+/g, '');

  // Check if this vehicle is already parked
  const existingTicket = await Ticket.findOne({
    vehicleNumber: formattedNumber,
    status: 'parked'
  });
  if (existingTicket) {
    throw { status: 400, message: `Vehicle ${vehicleNumber} is already parked at slot ${existingTicket.slotNumber}` };
  }

  // Count active tickets of this type
  const occupiedCount = await Ticket.countDocuments({
    vehicleType: type,
    status: 'parked'
  });

  if (occupiedCount >= limit) {
    throw { status: 409, message: 'Parking Full' };
  }

  // Assign lowest available slot number (e.g. C-1, C-2, etc.)
  const prefix = getSlotPrefix(type);
  const activeTickets = await Ticket.find(
    { vehicleType: type, status: 'parked' },
    { slotNumber: 1 }
  );
  const occupiedSlots = activeTickets.map((t) => t.slotNumber);

  let assignedSlot = null;
  for (let i = 1; i <= limit; i++) {
    const slotCand = `${prefix}-${i}`;
    if (!occupiedSlots.includes(slotCand)) {
      assignedSlot = slotCand;
      break;
    }
  }

  if (!assignedSlot) {
    // Fallback in case of concurrency race
    throw { status: 409, message: 'Parking Full' };
  }

  // Generate ticket ID sequentially
  const ticketId = await getNextTicketId();

  // Create new ticket record
  const ticket = new Ticket({
    ticketId,
    vehicleNumber: formattedNumber,
    vehicleType: type,
    slotNumber: assignedSlot,
    entryTime: new Date(),
    status: 'parked'
  });

  await ticket.save();
  return ticket;
};

/**
 * Exit a vehicle and calculate fare
 */
const exitVehicle = async (identifier) => {
  if (!identifier) {
    throw { status: 400, message: 'Ticket ID or Vehicle Number is required' };
  }

  const query = { status: 'parked' };
  if (identifier.toUpperCase().startsWith('TKT-')) {
    query.ticketId = identifier.toUpperCase();
  } else {
    query.vehicleNumber = identifier.toUpperCase().replace(/\s+/g, '');
  }

  // Find active parked vehicle ticket
  const ticket = await Ticket.findOne(query);
  if (!ticket) {
    throw { status: 404, message: 'Ticket not found or already exited' };
  }

  const exitTime = new Date();
  const entryTime = ticket.entryTime;

  // Calculate duration
  const ms = exitTime - entryTime;
  const rawHours = ms / (1000 * 60 * 60);
  const durationHours = Math.max(1, Math.ceil(rawHours)); // round up, at least 1 hour if tiny duration

  // Calculate fare
  let amount = 0;
  if (durationHours <= FARE_RULES.TIER_1.maxHours) {
    amount = FARE_RULES.TIER_1.fare;
  } else if (durationHours <= FARE_RULES.TIER_2.maxHours) {
    amount = FARE_RULES.TIER_2.fare;
  } else {
    amount = FARE_RULES.TIER_3.fare;
  }

  // Update ticket record
  ticket.exitTime = exitTime;
  ticket.amount = amount;
  ticket.status = 'exited';
  await ticket.save();

  return {
    ticketId: ticket.ticketId,
    vehicleNumber: ticket.vehicleNumber,
    entryTime: ticket.entryTime,
    exitTime: ticket.exitTime,
    durationHours,
    amount
  };
};

/**
 * Get all parked vehicles
 */
const getParkedVehicles = async () => {
  return await Ticket.find({ status: 'parked' }).sort({ entryTime: -1 });
};

module.exports = {
  getAvailability,
  parkVehicle,
  exitVehicle,
  getParkedVehicles
};
