import React, { useEffect, useState, useContext } from "react";
import { AcademyContext } from "../App";
import { API_URL } from "../api";
import Blog from "./Blog";

function Main() {
  const academy = useContext(AcademyContext);
  const [showBlog, setShowBlog] = useState(true);

  // 블로그 노출 여부 (학원별)
  useEffect(() => {
    if (!academy?._id) return;
    fetch(`${API_URL}/api/settings/${academy._id}/blog_show`)
      .then((res) => res.json())
      .then((data) => setShowBlog(data.show))
      .catch(() => setShowBlog(false));
  }, [academy]);

  if (!academy) {
    return (
      <div
        style={{
          maxWidth: 640,
          margin: "60px auto",
          textAlign: "center",
          color: "#888",
        }}
      >
        학원 정보를 불러올 수 없습니다.
      </div>
    );
  }

  return (
    <div
      className="container"
      style={{
        maxWidth: 640,
        margin: "48px auto",
        padding: "32px 6vw",
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 2px 18px #0001",
      }}
    >
      {/* 학원명 / 로고 */}
      <h1 style={{ textAlign: "center", marginBottom: 24 }}>
        {academy.logo && (
          <img
            src={academy.logo}
            alt="학원 로고"
            style={{ height: 50, marginRight: 12, verticalAlign: "middle" }}
          />
        )}
        {academy.name}
      </h1>

      {/* 소개글 */}
      {academy.description && (
        <p
          style={{
            fontSize: 16,
            lineHeight: 1.6,
            marginBottom: 28,
            textAlign: "center",
          }}
        >
          {academy.description}
        </p>
      )}

      {/* 주소 */}
      {academy.address && (
        <p style={{ marginBottom: 20, fontSize: 15 }}>
          <b>주소:</b> {academy.address}
        </p>
      )}

      {/* 강사진 */}
      {academy.teachers?.length > 0 && (
        <div style={{ marginBottom: 28 }}>
          <h3>강사진</h3>
          <ul style={{ marginTop: 10, paddingLeft: 18 }}>
            {academy.teachers.map((t, idx) => (
              <li key={idx}>
                {t.name} ({t.subject})
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 학원 시간표 */}
      {academy.schedule?.length > 0 && (
        <div style={{ marginBottom: 28 }}>
          <h3>시간표</h3>
          <ul style={{ marginTop: 10, paddingLeft: 18 }}>
            {academy.schedule.map((s, idx) => (
              <li key={idx}>
                {s.day} - {s.time} ({s.subject})
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* 블로그 */}
      {showBlog && <Blog limit={5} />}
    </div>
  );
}

export default Main;