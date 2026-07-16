const express = require('express');
const router = express.Router();
const Event = require('../models/Event');
const { protect, adminOrOrganizer } = require('../middleware/auth');

// @route   GET /api/events
// @desc    Get all events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find({}).populate('organizer', 'name email');
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/events/:id
// @desc    Get single event by ID
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('organizer', 'name email');
    if (event) {
      res.json(event);
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/events
// @desc    Create a new event
router.post('/', protect, adminOrOrganizer, async (req, res) => {
  try {
    const { title, description, date, location, category, imageUrl, capacity } = req.body;
    
    const event = new Event({
      title,
      description,
      date,
      location,
      category,
      imageUrl,
      capacity,
      organizer: req.user._id
    });

    const createdEvent = await event.save();
    res.status(201).json(createdEvent);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/events/:id
// @desc    Delete an event
router.delete('/:id', protect, adminOrOrganizer, async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    
    if (event) {
      // Check if the user is the organizer of the event
      if (event.organizer.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized to delete this event' });
      }
      await Event.deleteOne({ _id: event._id });
      res.json({ message: 'Event removed' });
    } else {
      res.status(404).json({ message: 'Event not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
