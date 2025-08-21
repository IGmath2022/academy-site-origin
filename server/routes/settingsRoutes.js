const express = require("express");
const router = express.Router();
const Setting = require("../models/Setting");
const multer = require("multer");
const { isAuthenticated, isAdmin } = require("../middleware/auth");

const upload = multer({ dest: "uploads/" });

// 블로그 표시 여부 조회
router.get("/blog_show", isAuthenticated, async (req, res) => {
  let setting = await Setting.findOne({ key: "blog_show", academyId: req.user.academyId });
  res.json({ show: setting?.value === "true" });
});

// 블로그 표시 여부 저장 (관리자 전용)
router.post("/blog_show", isAdmin, async (req, res) => {
  const { show } = req.body;
  await Setting.updateOne(
    { key: "blog_show", academyId: req.user.academyId },
    { value: show ? "true" : "false", academyId: req.user.academyId },
    { upsert: true }
  );
  res.json({ success: true });
});

// 특정 키 조회
router.get("/:key", isAuthenticated, async (req, res) => {
  const found = await Setting.findOne({ key: req.params.key, academyId: req.user.academyId });
  res.json(found || {});
});

// 키/값 저장 (관리자 전용)
router.post("/", isAdmin, async (req, res) => {
  const { key, value } = req.body;
  if (!key) return res.status(400).json({ error: "key는 필수입니다." });

  await Setting.updateOne(
    { key, academyId: req.user.academyId },
    { value, academyId: req.user.academyId },
    { upsert: true }
  );

  res.json({ key, value });
});

// 파일 업로드 (관리자 전용)
router.post("/upload", isAdmin, upload.single("file"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "파일 없음" });
  res.json({ filename: req.file.filename });
});

module.exports = router;