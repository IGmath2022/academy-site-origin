const express = require("express");
const router = express.Router();
const Parser = require("rss-parser");
const parser = new Parser();
const Academy = require("../models/Academy");
const { isAuthenticated } = require("../middleware/auth");

// 블로그 RSS 기본값
const DEFAULT_RSS = "https://rss.blog.naver.com/igmath2022.xml";

// 📌 학원별 블로그 RSS 가져오기
router.get("/", isAuthenticated, async (req, res) => {
  try {
    // 학원 정보 가져오기
    const academy = await Academy.findById(req.user.academyId);
    const rssUrl = academy?.settings?.blogRss || DEFAULT_RSS;

    const feed = await parser.parseURL(rssUrl);
    const list = feed.items.slice(0, 7).map(item => ({
      title: item.title,
      link: item.link,
      pubDate: item.pubDate,
      summary: item.contentSnippet,
    }));

    res.json(list);
  } catch (e) {
    console.error("블로그 RSS 연동 오류:", e);
    res.status(500).json({ error: "블로그 연동 오류" });
  }
});

module.exports = router;