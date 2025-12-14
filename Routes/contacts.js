const express = require('express');
const router = express.Router();
const Contact = require('../models/Contact');

// Create new contact
router.post('/', async (req, res) => {
  try {
    const { name, email, phone, service, message } = req.body;
    
    const newContact = new Contact({
      name,
      email,
      phone,
      service,
      message
    });

    await newContact.save();
    res.status(201).json({ message: 'Message sent successfully!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all contacts (admin only)
router.get('/', async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 });
    res.json(contacts);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;