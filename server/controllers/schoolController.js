const School = require('../models/School');

// 학교 목록 조회 (학원별)
exports.list = async (req, res) => {
  const academyId = req.user.academyId;
  const schools = await School.find({ academyId }).sort({ name: 1 });
  res.json(schools);
};

// 학교 등록 (학원별)
exports.create = async (req, res) => {
  const { name, region } = req.body;
  const academyId = req.user.academyId;

  if (!name) return res.status(400).json({ message: "학교명 필수" });
  try {
    const school = await School.create({ name, region, academyId });
    res.status(201).json(school);
  } catch (err) {
    res.status(500).json({ message: "학교 등록 실패", error: err.message });
  }
};

// 학교 삭제 (학원별)
exports.remove = async (req, res) => {
  const { id } = req.params;
  const academyId = req.user.academyId;

  const school = await School.findOne({ _id: id, academyId });
  if (!school) return res.status(404).json({ message: "학교 없음" });

  await School.deleteOne({ _id: id, academyId });
  res.json({ message: "삭제 완료" });
};