const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'mathacademy_secret_key';

// 인증 미들웨어 (JWT → req.user + academyId)
exports.isAuthenticated = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: '토큰 없음' });

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, SECRET);

    if (!decoded.academyId) {
      return res.status(403).json({ message: "학원 정보 누락된 토큰" });
    }

    req.user = decoded;
    req.academyId = decoded.academyId;
    next();
  } catch (err) {
    console.error("[인증 실패]", err);
    res.status(401).json({ message: '유효하지 않은 토큰' });
  }
};

// 관리자 권한 미들웨어
exports.isAdmin = (req, res, next) => {
  exports.isAuthenticated(req, res, () => {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: '관리자만 접근 가능' });
    }
    next();
  });
};