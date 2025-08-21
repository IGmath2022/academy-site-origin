const News = require('../models/News');
const path = require('path');
const fs = require('fs');

// 전체 공지 조회 (학원별)
exports.getAll = async (req, res) => {
  const news = await News.find({ academyId: req.user.academyId }).sort({ createdAt: -1 });
  res.json(news);
};

// 공지 등록 (여러 파일 첨부, 학원별)
exports.create = async (req, res) => {
  const { title, content, author } = req.body;
  const academyId = req.user.academyId;

  let files = [];
  if (req.files && req.files.length) {
    files = req.files.map(f => ({
      name: f.filename,
      originalName: f.originalname
    }));
  }

  const newNews = await News.create({ title, content, author, files, academyId });
  res.status(201).json(newNews);
};

// 공지 수정 (파일 교체/추가, 학원별)
exports.update = async (req, res) => {
  const { title, content } = req.body;
  const academyId = req.user.academyId;

  const news = await News.findOne({ _id: req.params.id, academyId });
  if (!news) return res.status(404).json({ message: '공지 없음' });

  news.title = title;
  news.content = content;

  if (req.files && req.files.length) {
    const newFiles = req.files.map(f => ({
      name: f.filename,
      originalName: f.originalname
    }));
    news.files = [...(news.files || []), ...newFiles];
  }

  await news.save();
  res.json(news);
};

// 공지 삭제 (학원별)
exports.remove = async (req, res) => {
  const academyId = req.user.academyId;

  const news = await News.findOne({ _id: req.params.id, academyId });
  if (!news) return res.status(404).json({ message: '공지 없음' });

  await News.deleteOne({ _id: req.params.id, academyId });
  res.json({ message: '삭제 완료' });
};

// 첨부파일 다운로드 (학원별, 한글/특수문자 파일명 지원)
exports.download = async (req, res) => {
  const filename = req.params.file;
  const academyId = req.user.academyId;
  const filePath = path.join(__dirname, "..", "uploads", "news", filename);

  if (!fs.existsSync(filePath)) return res.status(404).send("파일 없음");

  const news = await News.findOne({ "files.name": filename, academyId });
  if (!news) return res.status(404).send("공지 또는 파일 없음");

  const fileObj = (news.files || []).find(f => f.name === filename);
  if (!fileObj) return res.status(404).send("파일 정보 없음");

  const originName = fileObj.originalName;

  res.setHeader(
    "Content-Disposition",
    "attachment; filename=\"" + encodeURIComponent(originName).replace(/%/g, "\\x") +
    "\"; filename*=UTF-8''" + encodeURIComponent(originName)
  );
  res.setHeader('Content-Type', 'application/octet-stream');

  res.download(filePath, originName);
};