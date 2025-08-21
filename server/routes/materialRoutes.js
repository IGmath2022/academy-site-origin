const express = require('express');
const multer = require('multer');
const fs = require('fs');
const AWS = require('aws-sdk');
const Material = require('../models/Material');
const { isAuthenticated, isAdmin } = require('../middleware/auth');

const router = express.Router();

// Multer: 파일을 임시로 로컬에 저장
const upload = multer({ dest: 'uploads/' });

// Cloudflare R2 연결 설정
const s3 = new AWS.S3({
  endpoint: process.env.R2_ENDPOINT,
  accessKeyId: process.env.R2_ACCESS_KEY_ID,
  secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
  region: 'auto',
  signatureVersion: 'v4'
});

// 📌 자료 목록 조회
router.get('/', isAuthenticated, async (req, res) => {
  const list = await Material.find({ academyId: req.user.academyId }).sort({ createdAt: -1 });
  res.json(list);
});

// 📌 자료 업로드
router.post('/', isAdmin, upload.single('file'), async (req, res) => {
  try {
    const { title, description } = req.body;
    if (!req.file) {
      return res.status(400).json({ message: '파일이 없습니다.' });
    }

    // ✅ 한글 파일명 깨짐 방지
    const originalName = Buffer.from(req.file.originalname, 'latin1').toString('utf8');

    // R2 업로드 Key
    const keyName = `academy/${req.user.academyId}/${Date.now()}_${Math.random().toString(36).slice(2)}`;
    const fileStream = fs.createReadStream(req.file.path);

    const uploadResult = await s3.upload({
      Bucket: process.env.R2_BUCKET,
      Key: keyName,
      Body: fileStream,
      ACL: 'private'
    }).promise();

    // 임시 파일 삭제
    fs.unlinkSync(req.file.path);

    // DB 저장
    const newMaterial = await Material.create({
      title,
      description,
      file: keyName,
      originalName,
      academyId: req.user.academyId
    });

    res.status(201).json({
      ...newMaterial.toObject(),
      url: uploadResult.Location
    });
  } catch (err) {
    console.error('[파일 업로드 에러]', err);
    res.status(500).json({ message: '파일 업로드 실패', error: err.message });
  }
});

// 📌 파일 다운로드 링크 제공
router.get('/download/:id', isAuthenticated, async (req, res) => {
  try {
    const material = await Material.findOne({ _id: req.params.id, academyId: req.user.academyId });
    if (!material) return res.status(404).json({ message: '자료를 찾을 수 없습니다.' });

    const url = s3.getSignedUrl('getObject', {
      Bucket: process.env.R2_BUCKET,
      Key: material.file,
      Expires: 3600,
      ResponseContentDisposition: `attachment; filename*=UTF-8''${encodeURIComponent(material.originalName)}`
    });

    res.json({ url });
  } catch (err) {
    console.error('[파일 다운로드 에러]', err);
    res.status(500).json({ message: '다운로드 실패', error: err.message });
  }
});

// 📌 자료 + 클라우드 파일 삭제
router.delete('/:id', isAdmin, async (req, res) => {
  try {
    const material = await Material.findOne({ _id: req.params.id, academyId: req.user.academyId });
    if (!material) return res.status(404).json({ message: '자료를 찾을 수 없습니다.' });

    // R2 파일 삭제
    await s3.deleteObject({
      Bucket: process.env.R2_BUCKET,
      Key: material.file
    }).promise();

    // DB 삭제
    await Material.deleteOne({ _id: req.params.id, academyId: req.user.academyId });

    res.json({ message: '자료가 삭제되었습니다.' });
  } catch (err) {
    console.error('[자료 삭제 에러]', err);
    res.status(500).json({ message: '삭제 실패', error: err.message });
  }
});

module.exports = router;