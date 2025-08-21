const express = require("express");
const router = express.Router();
const { isAdmin, isAuthenticated } = require("../middleware/auth");
const SchoolPeriod = require("../models/SchoolPeriod");
const School = require("../models/School");

// 학원별 기간 목록 조회
router.get("/", isAuthenticated, async (req, res) => {
  const { schoolId } = req.query;
  const where = { academyId: req.user.academyId };
  if (schoolId) where.schoolId = schoolId;

  const periods = await SchoolPeriod.find(where)
    .populate("schoolId")
    .sort({ start: 1 })
    .lean();

  const patched = periods.map(p => ({
    ...p,
    schoolId: p.schoolId ? p.schoolId._id.toString() : "",
    schoolName: p.schoolId ? p.schoolId.name : ""
  }));

  res.json(patched);
});

// 학원별 기간 생성
router.post("/", isAdmin, async (req, res) => {
  const { schoolId, name, type, start, end, note } = req.body;

  const school = await School.findOne({ _id: schoolId, academyId: req.user.academyId });
  if (!school) return res.status(404).json({ message: "해당 학교 없음" });

  const period = await SchoolPeriod.create({
    schoolId,
    name,
    type,
    start,
    end,
    note,
    academyId: req.user.academyId
  });

  res.status(201).json(period);
});

// 학원별 기간 수정
router.put("/:id", isAdmin, async (req, res) => {
  const { name, type, start, end, note } = req.body;
  const period = await SchoolPeriod.findOne({ _id: req.params.id, academyId: req.user.academyId });
  if (!period) return res.status(404).json({ message: "해당 기간 없음" });

  Object.assign(period, { name, type, start, end, note });
  await period.save();
  res.json(period);
});

// 학원별 기간 삭제
router.delete("/:id", isAdmin, async (req, res) => {
  const period = await SchoolPeriod.findOne({ _id: req.params.id, academyId: req.user.academyId });
  if (!period) return res.status(404).json({ message: "해당 기간 없음" });

  await SchoolPeriod.deleteOne({ _id: req.params.id, academyId: req.user.academyId });
  res.json({ message: "삭제 완료" });
});

module.exports = router;