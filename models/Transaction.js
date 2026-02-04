const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  amount: {
  type: Number, 
  required: true, },
  type: { 
    type: String,
     enum: ['income', 'expense'],
      required: true,
     },
  createAt:{
    type:Date,
    default:Date.now,
  },
});

module.exports = mongoose.model('Transaction', transactionSchema);
