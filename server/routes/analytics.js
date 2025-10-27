const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const Event = require('../models/Event');
const Club = require('../models/Club');
const Registration = require('../models/Registration');
const Budget = require('../models/Budget');

// @route   GET /api/analytics/overview
// @desc    Get overall analytics
// @access  Private (Admin only)
router.get('/overview', auth, authorize('admin'), async (req, res) => {
  try {
    const totalEvents = await Event.countDocuments();
    const totalClubs = await Club.countDocuments();
    const totalRegistrations = await Registration.countDocuments();
    const totalBudgets = await Budget.countDocuments();

    const eventsByStatus = await Event.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const eventsByCategory = await Event.aggregate([
      {
        $group: {
          _id: '$category',
          count: { $sum: 1 }
        }
      }
    ]);

    const budgetsByStatus = await Budget.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalAmount: { $sum: '$requestedAmount' }
        }
      }
    ]);

    res.json({
      totalEvents,
      totalClubs,
      totalRegistrations,
      totalBudgets,
      eventsByStatus,
      eventsByCategory,
      budgetsByStatus
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/analytics/events
// @desc    Get event analytics
// @access  Private (Admin only)
router.get('/events', auth, authorize('admin'), async (req, res) => {
  try {
    const events = await Event.find()
      .populate('clubId', 'name')
      .populate('organizerId', 'name');

    const upcomingEvents = events.filter(e => new Date(e.startDate) > new Date());
    const pastEvents = events.filter(e => new Date(e.endDate) < new Date());

    const avgRegistrationRate = events.length > 0
      ? events.reduce((sum, e) => sum + (e.registrationCount / e.capacity * 100), 0) / events.length
      : 0;

    res.json({
      total: events.length,
      upcoming: upcomingEvents.length,
      past: pastEvents.length,
      avgRegistrationRate: avgRegistrationRate.toFixed(2)
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

