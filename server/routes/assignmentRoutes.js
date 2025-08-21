const express = require('express');
const router = express.Router();
const assignmentCtrl = require('../controllers/assignmentController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

// 과제 부여 (관리자 전용)
router.post('/', isAdmin, (req, res) => {
  req.academyId = req.user.academyId;
  assignmentCtrl.assignChapterToStudent(req, res);
});

// 내 과제 목록 조회
router.get('/', isAuthenticated, (req, res) => {
  req.academyId = req.user.academyId;
  assignmentCtrl.getMyAssignments(req, res);
});

// 과제 제거 (관리자 전용)
router.delete('/:id', isAdmin, (req, res) => {
  req.academyId = req.user.academyId;
  assignmentCtrl.removeAssignment(req, res);
});

module.exports = router;