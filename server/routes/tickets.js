const express = require('express');
const router = express.Router();
const Ticket = require('../models/Ticket');
const Event = require('../models/Event');
const { protect } = require('../middleware/auth');

// @route   POST /api/tickets
// @desc    Book a ticket for an event
router.post('/', protect, async (req, res) => {
  try {
    const { eventId } = req.body;
    const event = await Event.findById(eventId);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check capacity
    const ticketsBooked = await Ticket.countDocuments({ event: eventId, status: 'booked' });
    if (ticketsBooked >= event.capacity) {
      return res.status(400).json({ message: 'Event is fully booked' });
    }

    // Check if user already booked
    const existingTicket = await Ticket.findOne({ event: eventId, attendee: req.user._id });
    if (existingTicket) {
      return res.status(400).json({ message: 'You have already booked a ticket for this event' });
    }

    const ticket = new Ticket({
      event: eventId,
      attendee: req.user._id
    });

    const createdTicket = await ticket.save();
    res.status(201).json(createdTicket);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/tickets/my-tickets
// @desc    Get logged in user's tickets
router.get('/my-tickets', protect, async (req, res) => {
  try {
    const tickets = await Ticket.find({ attendee: req.user._id }).populate('event');
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/tickets/event/:eventId
// @desc    Get tickets for a specific event (Organizer only)
router.get('/event/:eventId', protect, async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    if (event.organizer.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to view tickets for this event' });
    }

    const tickets = await Ticket.find({ event: req.params.eventId }).populate('attendee', 'name email');
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
