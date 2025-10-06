const mongoose = require('mongoose');

const billSchema = new mongoose.Schema({
  name: String,
  mobile: String,
  address: {
    street: String,
    area: String,
    pincode: String
  },
  items: [
    {
      name: String,
      quantity: Number,
      price: Number
    }
  ],
  subtotal: Number,
  tax: Number,
  total: Number,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Bill', billSchema);
