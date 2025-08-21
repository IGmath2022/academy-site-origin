const StudentProgress = require('../models/StudentProgress');
const User = require('../models/User');
const Chapter = require('../models/Chapter');

// 진도 조회 (학원별)
exports.getProgress = async (req, res) => {
  try {
    const academyId = req.user.academyId;
    const where = { academyId };

    if (req.query.userId) where.userId = req.query.userId;
    if (req.query.chapterId) where.chapterId = req.query.chapterId;

    const progress = await StudentProgress.find(where)
      .populate({ path: 'userId', match: { academyId } })
      .populate({ path: 'chapterId', match: { academyId } });

    res.json(progress);
  } catch (e) {
    console.error('[진도조회에러]', e);
    res.status(500).json({ message: '진도 정보 조회 실패', error: e.toString() });
  }
};

// 진도 저장/수정 (학원별)
exports.saveProgress = async (req, res) => {
  const { userId, chapterId, memo, checked } = req.body;
  const academyId = req.user.academyId;

  if (!userId || !chapterId) {
    console.warn("[진도저장 400]", req.body);
    return res.status(400).json({ message: "userId, chapterId 필수" });
  }
  const date = new Date().toISOString().slice(0, 10);

  try {
    // 학원 검증
    const user = await User.findOne({ _id: userId, academyId });
    if (!user) return res.status(404).json({ message: "해당 학원 학생 없음" });

    const chapter = await Chapter.findOne({ _id: chapterId, academyId });
    if (!chapter) return res.status(404).json({ message: "해당 학원 챕터 없음" });

    let progress = await StudentProgress.findOne({ userId, chapterId, date, academyId });
    if (progress) {
      progress.memo = memo;
      if (checked !== undefined) progress.checked = checked;
      await progress.save();
    } else {
      progress = await StudentProgress.create({ userId, chapterId, date, memo, checked, academyId });
    }
    res.json(progress);
  } catch (e) {
    console.error("[진도 저장 에러]", e, req.body);
    res.status(500).json({ message: "진도 저장 실패", error: e.toString() });
  }
};