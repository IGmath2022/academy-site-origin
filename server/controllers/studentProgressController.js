const StudentProgress = require('../models/StudentProgress');

// 학생 진행 체크/저장 (학원별)
exports.checkProgress = async (req, res) => {
  const { userId, chapterId, memo } = req.body;
  const today = new Date().toISOString().slice(0, 10);
  const academyId = req.academyId;

  let progress = await StudentProgress.findOne({ userId, chapterId, date: today, academyId });
  if (progress) {
    progress.memo = memo;
    await progress.save();
  } else {
    progress = await StudentProgress.create({ userId, chapterId, date: today, memo, academyId });
  }
  res.json({ success: true, progress });
};

// 학생 진행 목록 조회 (학원별)
exports.listProgress = async (req, res) => {
  const { userId } = req.query;
  const academyId = req.academyId;

  const where = { academyId };
  if (userId) where.userId = userId;

  const list = await StudentProgress.find(where);
  res.json(list);
};