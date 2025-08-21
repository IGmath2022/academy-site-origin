const express = require("express");
const router = express.Router();
const nodemailer = require("nodemailer");
const Academy = require("../models/Academy");

const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASS = process.env.ADMIN_PASS;

const transporter = nodemailer.createTransport({
  service: "naver",
  auth: {
    user: ADMIN_EMAIL,
    pass: ADMIN_PASS,
  },
});

// 📌 상담 문의 메일 전송
router.post("/", async (req, res) => {
  const { name, contact, date, message, academyId } = req.body;

  try {
    // 학원별 메일 주소 확인
    const academy = await Academy.findById(academyId).lean();
    const targetEmail = academy?.settings?.contactEmail || ADMIN_EMAIL;

    await transporter.sendMail({
      from: `"${academy?.name || "학원 홈페이지"}" <${ADMIN_EMAIL}>`,
      to: targetEmail,
      subject: `[${academy?.name || "학원"}] 상담문의: ${name}`,
      text: `상담 신청자: ${name}\n연락처: ${contact}\n희망 날짜: ${date}\n문의 내용:\n${message}`,
    });

    res.json({ success: true });
  } catch (err) {
    console.error("메일 전송 오류:", err);
    res.status(500).json({ success: false, error: "메일 전송 오류" });
  }
});

module.exports = router;