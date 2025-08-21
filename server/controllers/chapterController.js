const Chapter = require('../models/Chapter');
const Subject = require('../models/Subject');

// 특정 과목의 모든 단원 조회 (학원별)
exports.getChaptersBySubject = async (req, res) => {
  const { subjectId } = req.params;
  const academyId = req.academyId;

  const subject = await Subject.findOne({ _id: subjectId, academyId });
  if (!subject) return res.status(404).json({ message: '해당 학원 과목 없음' });

  const chapters = await Chapter.find({ subjectId, academyId });
  res.json(chapters);
};

// 단원 추가 (학원별)
exports.createChapter = async (req, res) => {
  const { subjectId } = req.params;
  const { name, description, video_url } = req.body;
  const academyId = req.academyId;

  const subject = await Subject.findOne({ _id: subjectId, academyId });
  if (!subject) return res.status(404).json({ message: '해당 학원 과목 없음' });

  const chapter = await Chapter.create({ subjectId, name, description, video_url, academyId });
  res.status(201).json(chapter);
};

// 단원 수정 (학원별)
exports.updateChapter = async (req, res) => {
  const { id } = req.params;
  const { name, description, video_url } = req.body;
  const academyId = req.academyId;

  const chapter = await Chapter.findOne({ _id: id, academyId });
  if (!chapter) return res.status(404).json({ message: '해당 학원 단원 없음' });

  chapter.name = name;
  chapter.description = description;
  chapter.video_url = video_url;
  await chapter.save();

  res.json(chapter);
};

// 단원 삭제 (학원별)
exports.deleteChapter = async (req, res) => {
  const { id } = req.params;
  const academyId = req.academyId;

  const chapter = await Chapter.findOne({ _id: id, academyId });
  if (!chapter) return res.status(404).json({ message: '해당 학원 단원 없음' });

  await Chapter.deleteOne({ _id: id, academyId });
  res.json({ message: '삭제 완료' });
};