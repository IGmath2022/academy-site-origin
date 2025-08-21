const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const SECRET = process.env.JWT_SECRET || 'mathacademy_secret_key';

// 회원가입
exports.register = async (req, res) => {
  const { name, email, password, schoolId, parentPhone } = req.body;
  try {
    // 같은 학원 내에서만 이메일 중복 체크
    const exists = await User.findOne({ email, academyId: req.user.academyId });
    if (exists) return res.status(409).json({ message: '이미 가입된 이메일입니다.' });

    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({
      name,
      email,
      password: hashed,
      role: 'student',
      schoolId: schoolId || null,
      parentPhone: parentPhone || "",
      academyId: req.user.academyId
    });

    res.status(201).json({ message: '회원가입 성공', userId: user._id });
  } catch (err) {
    res.status(500).json({ message: '회원가입 실패', error: err.message });
  }
};

// 로그인
exports.login = async (req, res) => {
  const { email, password } = req.body;
  try {
    // 이메일은 학원 구분 없이 전역 고유해야 할 수도 있지만,
    // 여기서는 학원별로 다른 계정 허용 → academyId 반드시 포함
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: '존재하지 않는 이메일입니다.' });
    if (user.active === false) return res.status(403).json({ message: "비활성화된 계정입니다. 관리자에게 문의하세요." });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: '비밀번호가 틀렸습니다.' });

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role, academyId: user.academyId },
      SECRET,
      { expiresIn: '1d' }
    );

    res.json({ message: '로그인 성공', token, role: user.role, academyId: user.academyId });
  } catch (err) {
    res.status(500).json({ message: '로그인 실패', error: err.message });
  }
};