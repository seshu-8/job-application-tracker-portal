const mongoose = require('mongoose');

const jobSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  title:       { type: String, required: true, trim: true },
  company:     { type: String, required: true, trim: true },
  location:    { type: String, default: 'Remote' },
  status:      { type: String, enum: ['wishlisted','applied','interview','offer','rejected'], default: 'applied' },
  jobType:     { type: String, enum: ['Full-time','Internship','Part-time','Contract','Remote','Freelance'], default: 'Full-time' },
  appliedDate: { type: Date, default: Date.now },
  salary:      { type: String, default: '' },
  jobUrl:      { type: String, default: '' },
  notes:       { type: String, default: '' },
}, { timestamps: true });

module.exports = mongoose.model('Job', jobSchema);
