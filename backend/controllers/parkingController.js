const parkingService = require('../services/parkingService');

/**
 * GET /api/slots
 * Get current availability per vehicle type
 */
const getSlots = async (req, res, next) => {
  try {
    const availability = await parkingService.getAvailability();
    return res.status(200).json(availability);
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/park
 * Park a vehicle and return a ticket
 */
const park = async (req, res, next) => {
  try {
    const { vehicleNumber, vehicleType } = req.body;
    const ticket = await parkingService.parkVehicle(vehicleNumber, vehicleType);
    
    return res.status(201).json({
      success: true,
      ticket: {
        ticketId: ticket.ticketId,
        vehicleNumber: ticket.vehicleNumber,
        vehicleType: ticket.vehicleType,
        entryTime: ticket.entryTime,
        slotNumber: ticket.slotNumber // custom addition matching reference UI
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/exit
 * Exit a vehicle and calculate the fare
 */
const exit = async (req, res, next) => {
  try {
    const { ticketId, vehicleNumber } = req.body;
    const identifier = ticketId || vehicleNumber;
    const receipt = await parkingService.exitVehicle(identifier);
    
    return res.status(200).json({
      success: true,
      receipt
    });
  } catch (error) {
    next(error);
  }
};

/**
 * GET /api/parked
 * List the currently parked vehicles
 */
const getParked = async (req, res, next) => {
  try {
    const parked = await parkingService.getParkedVehicles();
    
    // Map to API contract shape
    const formattedParked = parked.map((ticket) => ({
      ticketId: ticket.ticketId,
      vehicleNumber: ticket.vehicleNumber,
      vehicleType: ticket.vehicleType,
      entryTime: ticket.entryTime,
      slotNumber: ticket.slotNumber // custom addition matching reference UI
    }));
    
    return res.status(200).json(formattedParked);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSlots,
  park,
  exit,
  getParked
};
