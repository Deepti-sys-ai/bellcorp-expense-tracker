const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 1. MIDDLEWARE
app.use(cors()); // Allows your frontend at port 3000 to talk to this backend
app.use(express.json());

// 2. MONGODB CONNECTION
// Replace the URI if you are using MongoDB Atlas, otherwise keep localhost
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/bellcorp';

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected Successfully'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// 3. TRANSACTION SCHEMA & MODEL
const transactionSchema = new mongoose.Schema({
  title: { type: String, required: true },
  amount: { type: Number, required: true },
  category: { type: String, required: true },
  date: { type: Date, default: Date.now },
  userId: { type: String, required: true } // This must match your Firebase UID
});

const Transaction = mongoose.model('Transaction', transactionSchema);

// 4. MAIN QUERY ROUTE (GET)
// This is the route your Dashboard.js calls
app.get('/api/transactions/:userId', async (req, res) => {
  try {
    const { userId } = req.params;
    console.log(`🔍 Searching for transactions for UID: ${userId}`);
    
    const transactions = await Transaction.find({ userId: userId });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ error: "Server Error fetching transactions" });
  }
});

// 5. POST ROUTE (ADD NEW)
app.post('/api/transactions', async (req, res) => {
  try {
    const newTransaction = new Transaction(req.body);
    const savedTransaction = await newTransaction.save();
    res.status(201).json(savedTransaction);
  } catch (err) {
    res.status(400).json({ error: "Error saving transaction" });
  }
});

// 6. START SERVER
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});