const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
  event: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true,
  },
  attendee: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  status: {
    type: String,
    enum: ['booked', 'cancelled'],
    default: 'booked',
  }
}, { timestamps: true });

// Prevent duplicate bookings
ticketSchema.index({ event: 1, attendee: 1 }, { unique: true });

module.exports = mongoose.model('Ticket', ticketSchema);
