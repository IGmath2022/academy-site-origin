const express = require('express');
const router = express.Router();
const SchoolSchedule = require('../models/SchoolSchedule');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

// 학원별 일정 조회
router.get('/', isAuthenticated, async (req, res) => {
  const { schoolId } = req.query;
  const where = { academyId: req.user.academyId };
  if (schoolId) where.schoolId = schoolId;

  const schedules = await SchoolSchedule.find(where).sort({ startDate: 1 });
  res.json(schedules);
});

// 학원별 일정 생성
router.post('/', isAdmin, async (req, res) => {
  const { name, type, startDate, endDate, schoolId } = req.body;

  const schedule = await SchoolSchedule.create({
    name,
    type,
    startDate,
    endDate,
    schoolId,
    academyId: req.user.academyId
  });

  res.status(201).json(schedule);
});

// 학원별 일정 삭제
router.delete('/:id', isAdmin, async (req, res) => {
  const sch = await SchoolSchedule.findOne({ _id: req.params.id, academyId: req.user.academyId });
  if (!sch) return res.status(404).json({ message: "일정 없음" });

  await SchoolSchedule.deleteOne({ _id: req.params.id, academyId: req.user.academyId });
  res.json({ message: "삭제 완료" });
});

module.exports = router;