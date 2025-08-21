const express = require('express');
const router = express.Router();
const chapterCtrl = require('../controllers/chapterController');
const { isAdmin, isAuthenticated } = require('../middleware/auth');
const Chapter = require('../models/Chapter');

// 특정 과목의 챕터 목록 (학원별)
router.get('/subject/:subjectId', isAuthenticated, (req, res) => {
  req.academyId = req.user.academyId;
  chapterCtrl.getChaptersBySubject(req, res);
});

// 챕터 생성 (관리자만)
router.post('/subject/:subjectId', isAdmin, (req, res) => {
  req.academyId = req.user.academyId;
  chapterCtrl.createChapter(req, res);
});

// 챕터 수정 (관리자만)
router.put('/:id', isAdmin, (req, res) => {
  req.academyId = req.user.academyId;
  chapterCtrl.updateChapter(req, res);
});

// 챕터 삭제 (관리자만)
router.delete('/:id', isAdmin, (req, res) => {
  req.academyId = req.user.academyId;
  chapterCtrl.deleteChapter(req, res);
});

// 전체 챕터 목록 (학원별)
router.get('/', isAuthenticated, async (req, res) => {
  const chapters = await Chapter.find({ academyId: req.user.academyId });
  res.json(chapters);
});

module.exports = router;