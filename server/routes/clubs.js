const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const Club = require('../models/Club');
const User = require('../models/User');
const Event = require('../models/Event');

// @route   GET /api/clubs
// @desc    Get all clubs
// @access  Public
router.get('/', async (req, res) => {
  try {
    const { category, isActive } = req.query;
    
    const query = {};
    if (category) query.category = category;
    if (isActive !== undefined) query.isActive = isActive === 'true';

    const clubs = await Club.find(query)
      .populate('presidentId', 'name email')
      .sort({ name: 1 });

    res.json(clubs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/clubs/:id
// @desc    Get single club
// @access  Public
router.get('/:id', async (req, res) => {
  try {
    const club = await Club.findById(req.params.id)
      .populate('presidentId', 'name email')
      .populate('members.userId', 'name email');

    if (!club) {
      return res.status(404).json({ message: 'Club not found' });
    }

    res.json(club);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/clubs
// @desc    Create new club
// @access  Private (Organizers and Admin)
router.post('/', auth, authorize('organizer', 'admin'), async (req, res) => {
  try {
    const { name, description, category, logo, banner } = req.body;

    const club = new Club({
      name,
      description,
      category,
      logo,
      banner,
      presidentId: req.user._id
    });

    await club.save();
    
    // Add user as president
    club.members.push({
      userId: req.user._id,
      role: 'president'
    });
    await club.save();

    // Update user's clubId
    await User.findByIdAndUpdate(req.user._id, { clubId: club._id, clubName: club.name });

    res.status(201).json(club);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/clubs/:id
// @desc    Update club
// @access  Private
router.put('/:id', auth, async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);

    if (!club) {
      return res.status(404).json({ message: 'Club not found' });
    }

    // Check if user is president or admin
    if (club.presidentId.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized to update this club' });
    }

    Object.assign(club, req.body);
    await club.save();

    res.json(club);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/clubs/:id/events
// @desc    Get all events for a club
// @access  Public
router.get('/:id/events', async (req, res) => {
  try {
    const events = await Event.find({ clubId: req.params.id })
      .populate('organizerId', 'name email')
      .sort({ startDate: 1 });

    res.json(events);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

