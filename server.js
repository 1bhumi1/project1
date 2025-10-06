const express = require('express')
const app = express()
const port = 3000
const path = require('path');
const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/foodzy');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const Bill = require('./models/bill'); // Correct path

app.post('/bill-details', async (req, res) => {
    try {
        const bill = new Bill(req.body);
        await bill.save();
        res.status(200).json({ message: 'Bill details saved successfully' });
    } catch (error) {
        console.error('Error saving bill details:', error);
        res.status(500).json({ message: 'Internal server error' });
    }
});

app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => {
  res.sendFile('index.html', { root: path.join(__dirname, 'public') });
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})