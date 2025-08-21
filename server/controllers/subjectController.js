const Subject = require('../models/Subject');

// 과목 전체 조회 (학원별)
exports.getSubjects = async (req, res) => {
  const academyId = req.academyId;
  const subjects = await Subject.find({ academyId });
  res.json(subjects);
};

// 과목 추가 (학원별)
exports.createSubject = async (req, res) => {
  const { name, description } = req.body;
  const academyId = req.academyId;

  const subject = await Subject.create({ name, description, academyId });
  res.status(201).json(subject);
};

// 과목 수정 (학원별)
exports.updateSubject = async (req, res) => {
  const { name, description } = req.body;
  const academyId = req.academyId;

  const subject = await Subject.findOne({ _id: req.params.id, academyId });
  if (!subject) return res.status(404).json({ message: '과목 없음' });

  subject.name = name;
  subject.description = description;
  await subject.save();

  res.json(subject);
};

// 과목 삭제 (학원별)
exports.deleteSubject = async (req, res) => {
  const academyId = req.academyId;

  const subject = await Subject.findOne({ _id: req.params.id, academyId });
  if (!subject) return res.status(404).json({ message: '과목 없음' });

  await Subject.deleteOne({ _id: req.params.id, academyId });
  res.json({ message: '삭제 완료' });
};