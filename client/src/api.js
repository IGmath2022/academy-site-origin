import axios from "axios";

export const API_URL = process.env.REACT_APP_API_URL || "http://localhost:4000";

// axios 인스턴스 생성
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

// 요청 인터셉터: 토큰 + academyId 자동 포함
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    const academyId = localStorage.getItem("academyId");

    if (token) {
      config.headers["Authorization"] = `Bearer ${token}`;
    }
    if (academyId) {
      config.headers["X-Academy-Id"] = academyId; // 커스텀 헤더
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;