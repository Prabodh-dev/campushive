const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const Volunteer = require('../models/Volunteer');
const Event = require('../models/Event');

// @route   POST /api/volunteers
// @desc    Apply to volunteer
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { eventId, role } = req.body;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if user is already a volunteer
    const existingVolunteer = await Volunteer.findOne({
      userId: req.user._id,
      eventId: eventId
    });

    if (existingVolunteer) {
      return res.status(400).json({ message: 'Already applied to volunteer' });
    }

    const volunteer = new Volunteer({
      userId: req.user._id,
      eventId: eventId,
      role: role || 'volunteer'
    });

    await volunteer.save();
    await volunteer.populate('userId eventId');

    res.status(201).json(volunteer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/volunteers/my-volunteerings
// @desc    Get user's volunteerings
// @access  Private
router.get('/my-volunteerings', auth, async (req, res) => {
  try {
    const volunteers = await Volunteer.find({ userId: req.user._id })
      .populate('eventId')
      .sort({ createdAt: -1 });

    res.json(volunteers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/volunteers/event/:eventId
// @desc    Get all volunteers for an event
// @access  Private (Organizers and Admin)
router.get('/event/:eventId', auth, async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if user is organizer or admin
    if (event.organizerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view volunteers' });
    }

    const volunteers = await Volunteer.find({ eventId: req.params.eventId })
      .populate('userId', 'name email phone');

    res.json(volunteers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/volunteers/:id/accept
// @desc    Accept volunteer application
// @access  Private (Organizers and Admin)
router.put('/:id/accept', auth, async (req, res) => {
  try {
    const volunteer = await Volunteer.findById(req.params.id)
      .populate('eventId');

    if (!volunteer) {
      return res.status(404).json({ message: 'Volunteer application not found' });
    }

    const event = volunteer.eventId;

    // Check if user is organizer or admin
    if (event.organizerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    volunteer.status = 'accepted';
    await volunteer.save();

    res.json(volunteer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/volunteers/:id/reject
// @desc    Reject volunteer application
// @access  Private (Organizers and Admin)
router.put('/:id/reject', auth, async (req, res) => {
  try {
    const volunteer = await Volunteer.findById(req.params.id)
      .populate('eventId');

    if (!volunteer) {
      return res.status(404).json({ message: 'Volunteer application not found' });
    }

    const event = volunteer.eventId;

    // Check if user is organizer or admin
    if (event.organizerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }

    volunteer.status = 'rejected';
    await volunteer.save();

    res.json(volunteer);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

