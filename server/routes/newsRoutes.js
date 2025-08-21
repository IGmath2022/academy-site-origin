const express = require("express");
const router = express.Router();
const path = require("path");
const newsController = require("../controllers/newsController");
const { isAuthenticated, isAdmin } = require("../middleware/auth");
const multer = require("multer");

// 안전한 파일명 생성
function safeFileName(originalname) {
  const ext = path.extname(originalname);
  const base = path.basename(originalname, ext).replace(/[^\w.-]/g, "_");
  const timestamp = Date.now() + '-' + Math.round(Math.random() * 1e9);
  return timestamp + '-' + base + ext;
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, "..", "uploads", "news"));
  },
  filename: (req, file, cb) => {
    cb(null, safeFileName(file.originalname));
  }
});
const upload = multer({ storage });

// 📌 뉴스 전체 조회 (학원별)
router.get("/", isAuthenticated, (req, res) => {
  req.query.academyId = req.user.academyId;
  newsController.getAll(req, res);
});

// 📌 뉴스 작성 (관리자 전용)
router.post("/", isAdmin, upload.array("files", 10), (req, res) => {
  req.body.academyId = req.user.academyId;
  newsController.create(req, res);
});

// 📌 뉴스 수정 (관리자 전용)
router.put("/:id", isAdmin, upload.array("files", 10), (req, res) => {
  req.body.academyId = req.user.academyId;
  newsController.update(req, res);
});

// 📌 뉴스 삭제 (관리자 전용)
router.delete("/:id", isAdmin, (req, res) => {
  req.academyId = req.user.academyId;
  newsController.remove(req, res);
});

// 📌 뉴스 파일 다운로드
router.get("/download/:file", isAuthenticated, (req, res) => {
  req.academyId = req.user.academyId;
  newsController.download(req, res);
});

module.exports = router;