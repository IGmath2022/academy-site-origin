import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { API_URL } from "../../api";
import { AcademyContext } from "../../App";

function SchoolPeriodsView({ schoolId }) {
  const academy = useContext(AcademyContext);
  const [periods, setPeriods] = useState([]);

  useEffect(() => {
    if (!schoolId || !academy?._id) return;
    const token = localStorage.getItem("token");
    axios
      .get(`${API_URL}/api/school-periods/${academy._id}`, {
        params: { schoolId },
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((r) => setPeriods(r.data))
      .catch((err) => {
        console.error(err);
        alert("기간 정보 불러오기 실패");
      });
  }, [schoolId, academy]);

  if (!schoolId) return null;
  if (periods.length === 0)
    return <div style={{ color: "#888", margin: "10px 0" }}>기간 기록 없음</div>;

  return (
    <div
      style={{
        background: "#f8fafd",
        padding: "10px 16px",
        borderRadius: 11,
        margin: "14px 0",
      }}
    >
      <b style={{ color: "#226ad6" }}>학교별 기간 안내</b>
      <ul style={{ paddingLeft: 0, listStyle: "none", margin: 0 }}>
        {periods.map((p) => (
          <li key={p._id} style={{ margin: "7px 0" }}>
            <span style={{ fontWeight: 600 }}>{p.name}</span> ({p.type})
            <br />
            <span style={{ color: "#888" }}>
              {p.start} ~ {p.end}
            </span>
            {p.note && (
              <div style={{ fontSize: 13, color: "#666" }}>{p.note}</div>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SchoolPeriodsView;