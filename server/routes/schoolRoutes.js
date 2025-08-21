const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/schoolController');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

// 학원별 학교 목록 조회
router.get('/', isAuthenticated, (req, res) => {
  req.academyId = req.user.academyId;
  ctrl.list(req, res);
});

// 학원별 학교 생성 (관리자만)
router.post('/', isAdmin, (req, res) => {
  req.academyId = req.user.academyId;
  ctrl.create(req, res);
});

// 학원별 학교 삭제 (관리자만)
router.delete('/:id', isAdmin, (req, res) => {
  req.academyId = req.user.academyId;
  ctrl.remove(req, res);
});

module.exports = router;