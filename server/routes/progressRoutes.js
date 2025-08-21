const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/progressController');
const { isAuthenticated } = require('../middleware/auth');

// 학원별 진행 상황 조회
router.get('/', isAuthenticated, (req, res) => {
  req.academyId = req.user.academyId;
  ctrl.getProgress(req, res);
});

// 학원별 진행 상황 저장
router.post('/', isAuthenticated, (req, res) => {
  req.academyId = req.user.academyId;
  ctrl.saveProgress(req, res);
});

module.exports = router;