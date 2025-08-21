const mongoose = require('mongoose');

const SchoolScheduleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: String,
  startDate: { type: String, required: true }, // YYYY-MM-DD
  endDate: { type: String, required: true },
  schoolId: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true },
  academyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Academy',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('SchoolSchedule', SchoolScheduleSchema);