const express = require('express');
const router = express.Router();
const Transaction = require('../models/Transaction');

// Add a transaction
router.post('/', async (req, res) => {
  try {
    const { amount,type}=req.body;
    const transaction = new Transaction({amount,type});
    await transaction.save();
    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message:"Server error" });
  }
});

// Get all transactions


module.exports = router;
