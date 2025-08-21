const Assignment = require('../models/Assignment');
const User = require('../models/User');
const Chapter = require('../models/Chapter');

// 학생별 단원(강의) 할당 (운영자)
exports.assignChapterToStudent = async (req, res) => {
  const { userId, chapterId } = req.body;
  const academyId = req.academyId;

  // 같은 학원의 유저/챕터인지 검증
  const user = await User.findOne({ _id: userId, academyId });
  if (!user) return res.status(404).json({ message: "해당 학원 학생 없음" });

  const chapter = await Chapter.findOne({ _id: chapterId, academyId });
  if (!chapter) return res.status(404).json({ message: "해당 학원 챕터 없음" });

  // 중복 확인
  const exists = await Assignment.findOne({ userId, chapterId, academyId });
  if (exists) return res.status(409).json({ message: '이미 할당된 강의입니다.' });

  const assignment = await Assignment.create({ userId, chapterId, academyId });
  res.status(201).json(assignment);
};

// 학생별 할당된 단원 전체 조회 (학생 대시보드)
exports.getMyAssignments = async (req, res) => {
  const { userId } = req.query;
  const academyId = req.academyId;

  // academyId 일치하는 과제만 조회
  const assignments = await Assignment.find({ userId, academyId })
    .populate({ path: 'chapterId', match: { academyId } });

  const mapped = assignments.map(a => ({
    ...a.toObject(),
    Chapter: a.chapterId
  }));

  res.json(mapped);
};

// 학생별 할당 해제 (운영자)
exports.removeAssignment = async (req, res) => {
  const { id } = req.params;
  const academyId = req.academyId;

  const assignment = await Assignment.findOne({ _id: id, academyId });
  if (!assignment) return res.status(404).json({ message: '할당 정보 없음' });

  await Assignment.deleteOne({ _id: id, academyId });
  res.json({ message: '할당 해제 완료' });
};