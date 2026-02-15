const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  date: { type: Date, default: Date.now },
  userId: { type: String, required: true } // Important: Links data to your Firebase User
});

module.exports = mongoose.model('Transaction', TransactionSchema);