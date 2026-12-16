
const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { fetchInternships } = require('../services/internshalaAPI');
const jwt = require('jsonwebtoken');

function authMiddleware(req,res,next){
  const auth = req.headers.authorization;
  if(!auth) return res.status(401).json({ message:'No token' });
  const token = auth.split(' ')[1];
  try{
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret_key');
    req.userId = payload.userId;
    next();
  }catch(err){ return res.status(401).json({ message:'Invalid token' }); }
}

// Utility: check expiry and remove if missed
async function checkDeadlineAndRemove(user){
  if(user.removed) return user;
  const last = user.internshipHistory[user.internshipHistory.length-1];
  if(last && last.status === 'ongoing'){
    const now = new Date();
    if(last.deadline && new Date(last.deadline) < now){
      last.status = 'missed';
      user.removed = true; // disqualify
      await user.save();
    }
  }
  return user;
}

router.get('/assign/:userId', authMiddleware, async (req,res) => {
  try{
    const userId = req.params.userId;
    if(userId !== req.userId) return res.status(403).json({ message:'Forbidden' });

    let user = await User.findById(userId);
    if(!user) return res.status(404).json({ message:'User not found' });
    if(user.removed) return res.status(403).json({ message:'User removed for missing deadline' });

    // If ongoing exists, return it
    const last = user.internshipHistory[user.internshipHistory.length-1];
    if(last && last.status === 'ongoing') return res.json({ internship: last });

    if(user.internshipsCompleted >= 6) return res.status(400).json({ message:'All internships completed' });

    const internships = await fetchInternships(user.course);
    if(!internships.length) return res.status(500).json({ message:'No internships available' });

    const random = Math.floor(Math.random() * internships.length);
    const internship = internships[random];
    const assignedAt = new Date();
    const deadline = new Date(assignedAt.getTime() + ( (internship.durationDays || 30) * 24 * 60 * 60 * 1000 ));

    user.internshipHistory.push({
      title: internship.title,
      company: internship.company,
      skills: internship.skills,
      location: internship.location,
      stipend: internship.stipend,
      assignedAt,
      deadline,
      status: 'ongoing'
    });

    await user.save();
    res.json({ internship: user.internshipHistory[user.internshipHistory.length-1] });
  }catch(err){
    console.error(err);
    res.status(500).json({ message:'Server error' });
  }
});

    router.post('/complete/:userId', authMiddleware, async (req, res) => {
  try {
    const userId = req.params.userId;
    if (userId !== req.userId) return res.status(403).json({ message: 'Forbidden' });

    let user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: 'User not found' });
    if (user.removed) return res.status(403).json({ message: 'User removed for missing deadline' });

    // Find ongoing internship
    const last = user.internshipHistory[user.internshipHistory.length - 1];
    if (!last || last.status !== 'ongoing') {
      return res.status(400).json({ message: 'No ongoing internship to complete' });
    }

    last.status = 'completed';
    last.completedAt = new Date();
    user.internshipsCompleted += 1;
    user.score += 10; // optional scoring

    await user.save();

    res.json({ message: 'Internship completed successfully', internshipsCompleted: user.internshipsCompleted });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});
module.exports = router;
