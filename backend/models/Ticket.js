const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema(
  {
    ticketId: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    vehicleNumber: {
      type: String,
      required: true,
      trim: true,
      uppercase: true
    },
    vehicleType: {
      type: String,
      required: true,
      enum: ['bike', 'car', 'truck']
    },
    slotNumber: {
      type: String,
      required: true,
      trim: true
    },
    entryTime: {
      type: Date,
      required: true,
      default: Date.now
    },
    exitTime: {
      type: Date,
      default: null
    },
    amount: {
      type: Number,
      default: null
    },
    status: {
      type: String,
      required: true,
      enum: ['parked', 'exited'],
      default: 'parked'
    }
  },
  {
    timestamps: true
  }
);

// Ensure unique index for vehicleNumber but ONLY when status is 'parked'.
// This allows the same vehicle to have multiple tickets over time, but only one active ticket at any moment.
ticketSchema.index(
  { vehicleNumber: 1 },
  { unique: true, partialFilterExpression: { status: 'parked' } }
);

module.exports = mongoose.model('Ticket', ticketSchema);
