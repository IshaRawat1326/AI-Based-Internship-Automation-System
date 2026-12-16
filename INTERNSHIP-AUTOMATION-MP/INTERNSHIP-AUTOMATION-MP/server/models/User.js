
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const internshipHistorySchema = new Schema({
  title: String,
  company: String,
  skills: [String],
  location: String,
  stipend: String,
  assignedAt: Date,
  deadline: Date,
  completedAt: Date,
  status: { type: String, enum: ['ongoing','completed','missed'], default: 'ongoing' }
}, { _id: false });

const userSchema = new Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  course: { type: String, required: true },
  internshipsCompleted: { type: Number, default: 0 },
  internshipHistory: [internshipHistorySchema],
  score: { type: Number, default: 0 },
  removed: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);