import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import { API_URL } from "../../api";
import { AcademyContext } from "../../App";

// -------------------------
// 학생 진도/메모 기록
// -------------------------
function StudentProgressHistory({ userId, chapters, academyId }) {
  const [progress, setProgress] = useState([]);

  useEffect(() => {
    if (!userId || !academyId) return;
    const token = localStorage.getItem("token");
    axios
      .get(`${API_URL}/api/progress/${academyId}?userId=${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(r => setProgress(r.data))
      .catch(err => console.error(err));
  }, [userId, academyId]);

  const getChapterName = id =>
    chapters.find(c => String(c._id) === String(id))?.name || id;

  return (
    <div style={{ marginTop: 22, padding: "10px 0 0", borderTop: "1px solid #eee" }}>
      <h4 style={{ margin: "0 0 7px 0", fontSize: 15, color: "#346" }}>진도/메모 기록</h4>
      {progress.length === 0 ? (
        <div style={{ color: "#999", fontSize: 13 }}>기록 없음</div>
      ) : (
        <ul style={{ fontSize: 15, padding: 0, margin: 0 }}>
          {progress.map(p => (
            <li key={p._id} style={{ marginBottom: 7, lineHeight: 1.6 }}>
              <span style={{ color: "#226ad6" }}>{p.date}</span>
              &nbsp;|&nbsp;<b>{getChapterName(p.chapterId)}</b>
              {p.memo && <> &nbsp;- <span style={{ color: "#444" }}>{p.memo}</span></>}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
// -------------------------
// 달력형 진도 표시
// -------------------------
function StudentProgressCalendar({ userId, academyId }) {
  const [progress, setProgress] = useState([]);

  useEffect(() => {
    if (!userId || !academyId) return;
    const token = localStorage.getItem("token");
    axios
      .get(`${API_URL}/api/progress/${academyId}?userId=${userId}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      .then(r => setProgress(r.data))
      .catch(err => console.error(err));
  }, [userId, academyId]);

  const dates = progress.map(p => p.date);

  return (
    <div style={{ marginTop: 18 }}>
      <h4 style={{ margin: "0 0 8px 0", fontSize: 15, color: "#346" }}>달력 보기</h4>
      <Calendar
        tileClassName={({ date }) => {
          const d = date.toISOString().slice(0, 10);
          return dates.includes(d) ? "highlight" : null;
        }}
      />
    </div>
  );
}

// -------------------------
// 학생 상세 모달
// -------------------------
function StudentDetailModal({ student, onClose, refresh, chapters, academyId }) {
  const [name, setName] = useState(student?.name || "");
  const [school, setSchool] = useState(student?.school || "");
  const [active, setActive] = useState(student?.active ?? true);

  if (!student) return null;

  const handleSave = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(`${API_URL}/api/users/${academyId}/${student._id}`, {
        name, school, active
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("학생 정보가 수정되었습니다.");
      refresh();
      onClose();
    } catch (err) {
      console.error(err);
      alert("수정 실패");
    }
  };

  const handleDelete = async () => {
    if (!window.confirm("정말 삭제하시겠습니까?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/api/users/${academyId}/${student._id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("삭제 완료");
      refresh();
      onClose();
    } catch (err) {
      console.error(err);
      alert("삭제 실패");
    }
  };

  return (
    <div style={{
      position: "fixed", top: 0, left: 0, width: "100%", height: "100%",
      background: "rgba(0,0,0,.4)", display: "flex", alignItems: "center",
      justifyContent: "center", zIndex: 1000
    }}>
      <div style={{
        background: "#fff", padding: 20, borderRadius: 10,
        width: "90%", maxWidth: 420, maxHeight: "90%", overflowY: "auto"
      }}>
        <h3 style={{ marginTop: 0, fontSize: 18 }}>{student.name}</h3>

        <div style={{ marginBottom: 10 }}>
          <label>이름: </label>
          <input value={name} onChange={e => setName(e.target.value)} style={{ width: "100%" }} />
        </div>

        <div style={{ marginBottom: 10 }}>
          <label>학교: </label>
          <input value={school} onChange={e => setSchool(e.target.value)} style={{ width: "100%" }} />
        </div>

        <label style={{ display: "block", marginBottom: 10 }}>
          <input
            type="checkbox"
            checked={active}
            onChange={e => setActive(e.target.checked)}
            style={{ marginRight: 6 }}
          />
          활성화 여부
        </label>

        <StudentProgressHistory userId={student._id} chapters={chapters} academyId={academyId} />
        <StudentProgressCalendar userId={student._id} academyId={academyId} />

        <div style={{ marginTop: 20, textAlign: "right" }}>
          <button onClick={handleSave} style={{ marginRight: 10 }}>저장</button>
          <button onClick={handleDelete} style={{ marginRight: 10, color: "red" }}>삭제</button>
          <button onClick={onClose}>닫기</button>
        </div>
      </div>
    </div>
  );
}
// -------------------------
// 메인 학생 관리자
// -------------------------
function StudentManager() {
  const academy = useContext(AcademyContext);
  const [students, setStudents] = useState([]);
  const [chapters, setChapters] = useState([]);
  const [selected, setSelected] = useState(null);
  const [newName, setNewName] = useState("");
  const [newSchool, setNewSchool] = useState("");

  useEffect(() => {
    if (!academy?._id) return;
    fetchAll();
  }, [academy]);

  const fetchAll = async () => {
    try {
      const token = localStorage.getItem("token");
      const [studentRes, chapterRes] = await Promise.all([
        axios.get(`${API_URL}/api/users/${academy._id}?role=student`, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        axios.get(`${API_URL}/api/chapters/${academy._id}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      ]);
      setStudents(studentRes.data);
      setChapters(chapterRes.data);
    } catch (err) {
      console.error(err);
      alert("학생 데이터를 불러오지 못했습니다.");
    }
  };

  const handleAdd = async () => {
    if (!newName) return alert("이름을 입력하세요");
    try {
      const token = localStorage.getItem("token");
      await axios.post(`${API_URL}/api/users/${academy._id}`, {
        name: newName, school: newSchool, role: "student"
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setNewName("");
      setNewSchool("");
      fetchAll();
    } catch (err) {
      console.error(err);
      alert("학생 추가 실패");
    }
  };

  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: 12,
        padding: 20,
        margin: "24px 0",
        background: "#fafafa"
      }}
    >
      <h3 style={{ marginTop: 0, marginBottom: 15 }}>학생 관리</h3>

      {/* 학생 추가 */}
      <div style={{ marginBottom: 15 }}>
        <input
          placeholder="학생 이름"
          value={newName}
          onChange={e => setNewName(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <input
          placeholder="학교"
          value={newSchool}
          onChange={e => setNewSchool(e.target.value)}
          style={{ marginRight: 8 }}
        />
        <button onClick={handleAdd}>추가</button>
      </div>

      {/* 학생 목록 */}
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <td style={{ padding: 8, border: "1px solid #ddd" }}>이름</td>
            <td style={{ padding: 8, border: "1px solid #ddd" }}>학교</td>
            <td style={{ padding: 8, border: "1px solid #ddd" }}>상태</td>
            <td style={{ padding: 8, border: "1px solid #ddd" }}>관리</td>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s._id}>
              <td style={{ padding: 8, border: "1px solid #eee" }}>{s.name}</td>
              <td style={{ padding: 8, border: "1px solid #eee" }}>{s.school}</td>
              <td style={{ padding: 8, border: "1px solid #eee" }}>
                {s.active ? "활성" : "비활성"}
              </td>
              <td style={{ padding: 8, border: "1px solid #eee" }}>
                <button onClick={() => setSelected(s)}>상세</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* 학생 상세 모달 */}
      {selected && (
        <StudentDetailModal
          student={selected}
          onClose={() => setSelected(null)}
          refresh={fetchAll}
          chapters={chapters}
          academyId={academy._id}
        />
      )}
    </div>
  );
}

export default StudentManager;