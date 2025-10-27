const express = require('express');
const router = express.Router();
const { auth } = require('../middleware/auth');
const Registration = require('../models/Registration');
const Event = require('../models/Event');
const QRCode = require('qrcode');

// @route   POST /api/registrations
// @desc    Register for an event
// @access  Private (Students)
router.post('/', auth, async (req, res) => {
  try {
    const { eventId } = req.body;

    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if event is approved
    if (event.status !== 'approved') {
      return res.status(400).json({ message: 'Event is not available for registration' });
    }

    // Check if registration deadline has passed
    if (new Date(event.registrationDeadline) < new Date()) {
      return res.status(400).json({ message: 'Registration deadline has passed' });
    }

    // Check if event is full
    if (event.registrationCount >= event.capacity) {
      return res.status(400).json({ message: 'Event is full' });
    }

    // Check if user is already registered
    const existingRegistration = await Registration.findOne({
      userId: req.user._id,
      eventId: eventId
    });

    if (existingRegistration) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }

    // Generate QR code
    const qrData = {
      userId: req.user._id,
      eventId: eventId,
      timestamp: new Date()
    };

    const qrCodeDataUrl = await QRCode.toDataURL(JSON.stringify(qrData));

    const registration = new Registration({
      userId: req.user._id,
      eventId: eventId,
      qrCodeUrl: qrCodeDataUrl
    });

    await registration.save();

    // Update event registration count
    event.registrationCount += 1;
    await event.save();

    await registration.populate('userId eventId');

    res.status(201).json(registration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/registrations/my-registrations
// @desc    Get user's registrations
// @access  Private
router.get('/my-registrations', auth, async (req, res) => {
  try {
    const registrations = await Registration.find({ userId: req.user._id })
      .populate('eventId')
      .sort({ registrationDate: -1 });

    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/registrations/event/:eventId
// @desc    Get all registrations for an event
// @access  Private (Organizers and Admin)
router.get('/event/:eventId', auth, async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if user is organizer or admin
    if (event.organizerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to view registrations' });
    }

    const registrations = await Registration.find({ eventId: req.params.eventId })
      .populate('userId', 'name email studentId phone');

    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/registrations/:id/attendance
// @desc    Mark attendance
// @access  Private (Organizers and Admin)
router.put('/:id/attendance', auth, async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id)
      .populate('eventId');

    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    const event = registration.eventId;

    // Check if user is organizer or admin
    if (event.organizerId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to mark attendance' });
    }

    registration.attendanceMarked = true;
    registration.attendanceTime = new Date();
    registration.status = 'attended';
    await registration.save();

    res.json(registration);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

