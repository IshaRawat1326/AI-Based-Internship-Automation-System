const express = require('express');
const router = express.Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

router.post('/register', async (req,res) => {
  try {
    const { username, email, password, course } = req.body;
    if(!username||!email||!password||!course) return res.status(400).json({ message:'Missing fields' });

    const existing = await User.findOne({ email });
    if(existing) return res.status(400).json({ message: 'Email already in use' });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ username, email, password: hashed, course });
    await user.save();
    res.json({ message: 'Registered successfully' });
  } catch(err){
    console.error(err);
    res.status(500).json({ message:'Server error' });
  }
});

router.post('/login', async (req,res) => {
  try{
    const { email, password } = req.body;
    if(!email||!password) return res.status(400).json({ message:'Missing fields' });
    const user = await User.findOne({ email });
    if(!user) return res.status(400).json({ message:'User not found' });

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) return res.status(400).json({ message:'Invalid credentials' });

    const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET || 'secret_key', { expiresIn: '7d' });
    res.json({ token, user: { id: user._id, username: user.username, email: user.email, course: user.course } });
  }catch(err){
    console.error(err);
    res.status(500).json({ message:'Server error' });
  }
});

module.exports = router;