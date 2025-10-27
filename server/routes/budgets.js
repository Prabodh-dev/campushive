const express = require('express');
const router = express.Router();
const { auth, authorize } = require('../middleware/auth');
const Budget = require('../models/Budget');
const Club = require('../models/Club');
const Event = require('../models/Event');

// @route   GET /api/budgets
// @desc    Get all budgets
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    let budgets;

    if (req.user.role === 'admin') {
      budgets = await Budget.find()
        .populate('clubId eventId')
        .sort({ createdAt: -1 });
    } else {
      // Get budgets for user's club
      const club = await Club.findOne({ presidentId: req.user._id });
      if (club) {
        budgets = await Budget.find({ clubId: club._id })
          .populate('clubId eventId')
          .sort({ createdAt: -1 });
      } else {
        budgets = [];
      }
    }

    res.json(budgets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   POST /api/budgets
// @desc    Create budget request
// @access  Private (Organizers)
router.post('/', auth, async (req, res) => {
  try {
    const { clubId, eventId, title, description, requestedAmount, category, supportingDocuments } = req.body;

    const budget = new Budget({
      clubId,
      eventId,
      title,
      description,
      requestedAmount,
      category,
      supportingDocuments,
      status: 'pending'
    });

    await budget.save();
    await budget.populate('clubId eventId');

    res.status(201).json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/budgets/:id/approve
// @desc    Approve budget request
// @access  Private (Admin only)
router.put('/:id/approve', auth, authorize('admin'), async (req, res) => {
  try {
    const { approvedAmount } = req.body;
    const budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({ message: 'Budget request not found' });
    }

    budget.status = 'approved';
    budget.approvedAmount = approvedAmount || budget.requestedAmount;
    budget.approvedBy = req.user._id;
    budget.approvedAt = new Date();

    await budget.save();

    res.json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   PUT /api/budgets/:id/reject
// @desc    Reject budget request
// @access  Private (Admin only)
router.put('/:id/reject', auth, authorize('admin'), async (req, res) => {
  try {
    const { rejectionReason } = req.body;
    const budget = await Budget.findById(req.params.id);

    if (!budget) {
      return res.status(404).json({ message: 'Budget request not found' });
    }

    budget.status = 'rejected';
    budget.rejectionReason = rejectionReason;
    budget.approvedBy = req.user._id;
    budget.approvedAt = new Date();

    await budget.save();

    res.json(budget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;

