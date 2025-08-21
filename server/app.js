require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const axios = require("axios");
const cron = require("node-cron");

const app = express();
const PORT = process.env.PORT || 4000;

// Models
const Academy = require("./models/Academy");
const User = require("./models/User");
const bcrypt = require("bcryptjs");

// === CORS (프론트 주소 넣기!) ===
app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:3000",
  credentials: true
}));
app.use(express.json());

// === CRON: 자동 하원 처리 ===
cron.schedule("0 23 * * *", async () => {
  try {
    await axios.post(`${process.env.SERVER_URL}/api/attendance/auto-leave`);
    console.log(`[CRON] ${new Date().toLocaleString()} 자동 하원처리 완료`);
  } catch (e) {
    console.error("[CRON 실패]", e.message);
  }
});

// === 서버 외부 IP 조회 ===
app.get("/myip", async (req, res) => {
  try {
    const { data } = await axios.get("https://ipinfo.io/ip");
    res.send(data);
  } catch (err) {
    res.send("Error: " + err.message);
  }
});

// === DB 연결 ===
mongoose.connect(process.env.MONGO_URL, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(async () => {
  console.log("MongoDB Connected!");

  // ==== 멀티테넌트 도메인 기반 academyId 세팅 ====
  app.use(async (req, res, next) => {
    const host = req.hostname.replace(/^www\./, "");
    const academy = await Academy.findOne({ "settings.domain": host });
    if (academy) {
      req.academyId = academy._id.toString();
    }
    next();
  });

  // ==== 라우트 연결 ====
  app.use("/uploads", express.static("uploads"));
  app.use("/api/auth", require("./routes/authRoutes"));
  app.use("/api/subjects", require("./routes/subjectRoutes"));
  app.use("/api/chapters", require("./routes/chapterRoutes"));
  app.use("/api/assignments", require("./routes/assignmentRoutes"));
  app.use("/api/users", require("./routes/userRoutes"));
  app.use("/api/news", require("./routes/newsRoutes"));
  app.use("/api/materials", require("./routes/materialRoutes"));
  app.use("/api/contact", require("./routes/contactRoutes"));
  app.use("/api/blog", require("./routes/blogRoutes"));
  app.use("/api/settings", require("./routes/settingsRoutes"));
  app.use("/api/progress", require("./routes/studentProgressRoutes"));
  app.use("/api/progress", require("./routes/progressRoutes"));
  app.use("/api/schools", require("./routes/schoolRoutes"));
  app.use("/api/schoolschedules", require("./routes/schoolScheduleRoutes"));
  app.use("/api/school-periods", require("./routes/schoolPeriodRoutes"));
  app.use("/api/attendance", require("./routes/attendanceRoutes"));
  app.use("/api/files", require("./routes/upload"));
  app.use("/api/banner", require("./routes/bannerUpload"));

  // 메인
  app.get("/", (req, res) => {
    res.send("멀티테넌트 학원 서버가 정상 동작 중입니다!");
  });

  // ==== 샘플 아카데미 + 유저 자동 생성 ====
  (async () => {
    let academy = await Academy.findOne({ name: "기본학원" });
    if (!academy) {
      academy = await Academy.create({
        name: "기본학원",
        settings: { domain: "localhost" }
      });
      console.log("기본 학원 생성 완료:", academy._id);
    }

    const adminPass = await bcrypt.hash("admin1234", 10);
    const studentPass = await bcrypt.hash("student1234", 10);

    const defaultUsers = [
      { name: "운영자", email: "admin@example.com", password: adminPass, role: "admin", academyId: academy._id },
      { name: "학생A", email: "student1@example.com", password: studentPass, role: "student", academyId: academy._id },
      { name: "학생B", email: "student2@example.com", password: studentPass, role: "student", academyId: academy._id }
    ];

    for (const u of defaultUsers) {
      const found = await User.findOne({ email: u.email, academyId: academy._id });
      if (!found) await User.create(u);
    }
    console.log("기본 학원 샘플 계정 생성 완료!");
  })();

  // ==== 서버 시작 ====
  app.listen(PORT, () => {
    console.log(`서버 실행 중 → http://localhost:${PORT}`);
  });
})
.catch(err => {
  console.error("MongoDB 연결 실패:", err);
  process.exit(1);
});