const express = require('express');
const router = express.Router();
const subjectCtrl = require('../controllers/subjectController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

// 과목 목록 조회 (학원별)
router.get('/', isAuthenticated, (req, res) => {
  req.academyId = req.user.academyId;
  subjectCtrl.getSubjects(req, res);
});

// 과목 생성 (관리자만)
router.post('/', isAdmin, (req, res) => {
  req.academyId = req.user.academyId;
  subjectCtrl.createSubject(req, res);
});

// 과목 수정 (관리자만)
router.put('/:id', isAdmin, (req, res) => {
  req.academyId = req.user.academyId;
  subjectCtrl.updateSubject(req, res);
});

// 과목 삭제 (관리자만)
router.delete('/:id', isAdmin, (req, res) => {
  req.academyId = req.user.academyId;
  subjectCtrl.deleteSubject(req, res);
});

module.exports = router;