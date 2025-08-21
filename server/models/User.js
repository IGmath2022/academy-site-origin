const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  schoolId: { type: mongoose.Schema.Types.ObjectId, ref: 'School', default: null },
  parentPhone: { type: String, required: true }, // 01012345678
  active: { type: Boolean, default: true },
  academyId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Academy', 
    required: true 
  }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);