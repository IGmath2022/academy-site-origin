import React, { useEffect, useState, useContext } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AcademyContext } from "../App";

function NavBar() {
  const [role, setRole] = useState(() => localStorage.getItem("role"));
  const location = useLocation();
  const navigate = useNavigate();
  const academy = useContext(AcademyContext);

  // localStorage의 role이 바뀌면 state 동기화
  useEffect(() => {
    function syncRole() {
      setRole(localStorage.getItem("role"));
    }
    window.addEventListener("storage", syncRole);
    syncRole();
    return () => window.removeEventListener("storage", syncRole);
  }, []);

  // 라우트 이동시에도 state 동기화
  useEffect(() => {
    setRole(localStorage.getItem("role"));
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    setRole(null); // 상태 즉시 반영
    navigate("/login");
  };

  const settings = academy?.settings || {};

  return (
    <nav style={{
      display: "flex", flexWrap: "wrap", justifyContent: "space-between",
      alignItems: "center", background: "#2d4373", padding: "10px 4vw", marginBottom: 24,
      position: "sticky", top: 0, zIndex: 100
    }}>
      <div style={{
        display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center"
      }}>
        <Link style={{
          color: "white", fontWeight: "bold", fontSize: 20, textDecoration: "none"
        }} to="/">{academy?.name || "학원"}</Link>

        <Link style={{ color: "white", textDecoration: "none" }} to="/news">공지사항</Link>
        <Link to="/contact" style={{ color: "#fff", textDecoration: "none" }}>상담문의</Link>

        {/* 블로그 기능 토글 */}
        {settings.blog && (
          <Link to="/blog" style={{ color: "#fff", textDecoration: "none" }}>블로그최신글</Link>
        )}

        {/* 자료실 기능 토글 */}
        {settings.materials && (
          <Link style={{ color: "white", textDecoration: "none" }} to="/materials">자료실</Link>
        )}
      </div>
      <div style={{
        display: "flex", gap: 8, alignItems: "center", marginTop: 8
      }}>
        {role === "admin" && (
          <Link style={{ color: "white", textDecoration: "none" }} to="/dashboard">관리자 대시보드</Link>
        )}
        {role === "student" && (
          <Link style={{ color: "white", textDecoration: "none" }} to="/dashboard">내 강의실</Link>
        )}
        {role ? (
          <button
            onClick={handleLogout}
            style={{
              background: "#fff",
              color: "#2d4373",
              border: "none",
              borderRadius: 8,
              padding: "6px 18px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            로그아웃
          </button>
        ) : (
          <>
            <Link style={{ color: "white", textDecoration: "none" }} to="/login">로그인</Link>
            <Link style={{ color: "white", textDecoration: "none" }} to="/register">회원가입</Link>
          </>
        )}

        {/* 네이버 블로그 버튼 (토글 가능) */}
        {settings.blog && (
          <a
            href="https://blog.naver.com/igmath2022"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "white",
              background: "#03c75a",
              borderRadius: 12,
              padding: "3px 12px",
              fontWeight: "bold",
              textDecoration: "none",
              marginLeft: 8
            }}
          >
            네이버블로그
          </a>
        )}

        {/* 유튜브 버튼 (고정) */}
        <a
          href="https://www.youtube.com/@%EC%86%A1%EC%9D%B8%EA%B7%9C-m1r"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: "white",
            background: "#ff0000",
            borderRadius: 12,
            padding: "3px 12px",
            fontWeight: "bold",
            textDecoration: "none",
            marginLeft: 8
          }}
        >
          유튜브
        </a>

        {/* 카카오 상담 토글 */}
        {settings.kakao && (
          <a
            href="https://pf.kakao.com/_dSHvxj"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "white",
              background: "#FEE500",
              borderRadius: 12,
              padding: "3px 12px",
              fontWeight: "bold",
              textDecoration: "none",
              marginLeft: 8
            }}
          >
            카카오문의
          </a>
        )}
      </div>
    </nav>
  );
}

export default NavBar;