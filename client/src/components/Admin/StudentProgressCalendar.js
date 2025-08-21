import React, { useEffect, useState, useContext } from "react";
import Calendar from "react-calendar"; // npm install react-calendar
import "react-calendar/dist/Calendar.css";
import axios from "axios";
import { API_URL } from "../../api";
import { AcademyContext } from "../../App";

function StudentProgressCalendar({ userId, chapters = [] }) {
  const academy = useContext(AcademyContext);
  const [progressList, setProgressList] = useState([]);
  const [selectedDate, setSelectedDate] = useState(null);

  useEffect(() => {
    if (!userId || !academy?._id) return;
    const token = localStorage.getItem("token");
    axios
      .get(`${API_URL}/api/progress/${academy._id}?userId=${userId}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setProgressList(res.data))
      .catch((err) => {
        console.error(err);
        alert("진도 불러오기 실패");
      });
  }, [userId, academy]);

  // 날짜별 진도
  function progressOnDate(date) {
    const ymd = date.toISOString().slice(0, 10);
    return progressList.filter((p) => p.date === ymd);
  }

  // 챕터명 찾기
  const getChapterName = (id) =>
    chapters.find((c) => c._id === id)?.name || id;

  return (
    <div style={{ margin: "18px 0" }}>
      <Calendar
        onChange={setSelectedDate}
        value={selectedDate}
        tileContent={({ date }) => {
          const list = progressOnDate(date);
          if (list.length === 0) return null;
          return (
            <span style={{ color: "#226ad6", fontWeight: "bold" }}>•</span>
          );
        }}
      />
      {selectedDate && (
        <div style={{ marginTop: 16 }}>
          <b>{selectedDate.toISOString().slice(0, 10)} 진도 기록</b>
          <ul style={{ fontSize: 15, margin: 0, padding: 0 }}>
            {progressOnDate(selectedDate).length === 0 ? (
              <li style={{ color: "#888" }}>기록 없음</li>
            ) : (
              progressOnDate(selectedDate).map((p) => (
                <li key={p._id}>
                  <b>{getChapterName(p.chapterId)}</b>
                  {p.memo && <span style={{ color: "#444" }}> — {p.memo}</span>}
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}

export default StudentProgressCalendar;