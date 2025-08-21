const mongoose = require('mongoose');

const SchoolPeriodSchema = new mongoose.Schema({
  name: { type: String, required: true },
  start: { type: String, required: true }, // YYYY-MM-DD
  end: { type: String, required: true },
  type: String,
  note: String,
  schoolId: { type: mongoose.Schema.Types.ObjectId, ref: 'School', required: true },
  academyId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Academy',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('SchoolPeriod', SchoolPeriodSchema);