import React, { useContext } from "react";
import { AcademyContext } from "../App";

function FloatingContact() {
  const academy = useContext(AcademyContext);
  const settings = academy?.settings || {};

  return (
    <div style={{
      position: "fixed",
      right: 24,
      bottom: 28,
      zIndex: 9999,
      display: "flex",
      flexDirection: "column",
      gap: 13
    }}>
      {/* 카카오톡 플로팅버튼 (토글) */}
      {settings.kakao && (
        <a
          href="https://pf.kakao.com/_dSHvxj"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            width: 54,
            height: 54,
            borderRadius: "50%",
            background: "#FEE500",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 2px 12px rgba(0,0,0,0.13)",
            border: "1.5px solid #f5cf00",
            transition: "transform .14s",
          }}
          title="카카오톡 1:1 문의"
          onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
          onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
        >
          {/* 카카오톡 말풍선+TALK 공식 로고 SVG */}
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <ellipse cx="16" cy="16" rx="16" ry="16" fill="#3C1E1E" />
            <path
              d="M16 6C10.477 6 6 9.686 6 14.01c0 2.406 1.524 4.544 3.916 5.868-.174.629-.622 2.243-.718 2.61-.111.42.155.417.329.304.135-.09 2.142-1.41 3.021-1.981.818.14 1.684.217 2.58.217 5.523 0 10-3.686 10-8.01S21.523 6 16 6z"
              fill="#FEE500"
            />
            <text
              x="16"
              y="17.5"
              textAnchor="middle"
              fill="#3C1E1E"
              fontWeight="bold"
              fontSize="7.5"
            >
              TALK
            </text>
          </svg>
        </a>
      )}

      {/* 전화 플로팅버튼 (고정) */}
      <a
        href="tel:025632925"
        style={{
          width: 54,
          height: 54,
          borderRadius: "50%",
          background: "linear-gradient(135deg,#63b3ed 75%,#4299e1 100%)",
          boxShadow: "0 2px 12px rgba(0,0,0,0.13)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          fontSize: 27,
          fontWeight: 700,
          border: "1.5px solid #5caaf6",
          transition: "transform .14s"
        }}
        title="전화 문의"
        onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.08)")}
        onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
      >
        <svg width="28" height="28" viewBox="0 0 22 22" fill="none">
          <path
            d="M17.9 14.43l-3.2-.46a1.73 1.73 0 0 0-1.43.5l-1.4 1.42a13.07 13.07 0 0 1-6.16-6.17l1.42-1.41c.36-.36.53-.89.47-1.41l-.46-3.19A1.73 1.73 0 0 0 4.73 2.1H2.82A1.74 1.74 0 0 0 1.09 3.82c0 9.06 7.37 16.44 16.44 16.44a1.74 1.74 0 0 0 1.73-1.73v-1.91c0-.9-.65-1.66-1.46-1.82z"
            fill="#fff"
          />
        </svg>
      </a>
    </div>
  );
}

export default FloatingContact;