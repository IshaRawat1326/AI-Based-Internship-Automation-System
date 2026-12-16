
const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const internshipSchema = new Schema({
  course: String,
  title: String,
  company: String,
  skills: [String],
  location: String,
  stipend: String,
  durationDays: { type: Number, default: 30 }
});

module.exports = mongoose.model('Internship', internshipSchema);