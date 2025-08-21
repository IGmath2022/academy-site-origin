const mongoose = require('mongoose');

const AcademySchema = new mongoose.Schema({
  name: { type: String, required: true },
  logo: { type: String },
  color: { type: String, default: '#000000' },
  domain: { type: String, unique: true },
  settings: {
    banner: { type: Boolean, default: true },
    materials: { type: Boolean, default: true },
    kakao: { type: Boolean, default: false },
    blog: { type: Boolean, default: false },
    attendance: { type: Boolean, default: false },
    progress: { type: Boolean, default: true }
  }
}, { timestamps: true });

module.exports = mongoose.model('Academy', AcademySchema);