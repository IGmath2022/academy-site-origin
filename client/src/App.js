import React, { useEffect, useState, createContext } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "./api"; // API 기본 세팅
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Main from "./pages/Main";
import News from "./pages/News";
import Layout from "./components/Layout";
import Materials from "./pages/Materials";
import Contact from "./pages/Contact";
import Blog from "./pages/Blog";
import AttendancePage from "./pages/AttendancePage";

// === Context 생성 (academyId + settings 전역 공유) ===
export const AcademyContext = createContext(null);

function App() {
  const [academy, setAcademy] = useState(null);
  const [loading, setLoading] = useState(true);

  // 도메인 기반 학원 정보 로딩
  useEffect(() => {
    const fetchAcademy = async () => {
      try {
        const host = window.location.hostname;
        const res = await axios.get(`/academy/domain-lookup?domain=${host}`);
        setAcademy(res.data);

        // ✅ academyId localStorage에 저장
        if (res.data && res.data._id) {
          localStorage.setItem("academyId", res.data._id);
        }
      } catch (err) {
        console.error("학원 정보 로딩 실패:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchAcademy();
  }, []);

  if (loading) return <div>로딩중...</div>;
  if (!academy) return <div>학원 정보를 찾을 수 없습니다.</div>;

  return (
    <AcademyContext.Provider value={academy}>
      <BrowserRouter>
        <Routes>
          {/* NavBar/FloatingContact 있는 Layout */}
          <Route element={<Layout />}>
            <Route path="/" element={<Main />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/news" element={<News />} />
            <Route path="/materials" element={<Materials />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
          </Route>

          {/* NavBar/FloatingContact 없는 Layout */}
          <Route path="/attendancePage" element={<Layout hideNavBar={true} />}>
            <Route index element={<AttendancePage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AcademyContext.Provider>
  );
}

export default App;