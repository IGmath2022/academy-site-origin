const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/studentProgressController');
const { isAuthenticated } = require('../middleware/auth');

// 학생 진행 체크
router.post('/', isAuthenticated, (req, res) => {
  req.academyId = req.user.academyId;
  ctrl.checkProgress(req, res);
});

// 학생 진행 목록 조회
router.get('/', isAuthenticated, (req, res) => {
  req.academyId = req.user.academyId;
  ctrl.listProgress(req, res);
});

module.exports = router;