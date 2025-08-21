import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { API_URL } from "../../api";
import { AcademyContext } from "../../App";

function AdminNoticeManager() {
  const academy = useContext(AcemyContext);
  const [news, setNews] = useState([]);
  const [form, setForm] = useState({ title: "", content: "", author: "", files: [] });
  const [editId, setEditId] = useState(null);

  const token = localStorage.getItem("token");

  // 공지 불러오기
  const fetchNews = async () => {
    if (!academy?._id) return;
    try {
      const res = await axios.get(`${API_URL}/api/news/${academy._id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setNews(res.data);
    } catch (err) {
      console.error(err);
      alert("공지 불러오기 실패");
    }
  };

  useEffect(() => {
    fetchNews();
    // eslint-disable-next-line
  }, [academy]);

  // 입력 핸들
  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((f) => ({
      ...f,
      [name]: files ? Array.from(files) : value,
    }));
  };

  // 등록/수정
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!academy?._id) return;

    const data = new FormData();
    data.append("title", form.title);
    data.append("content", form.content);
    data.append("author", form.author);
    if (form.files && form.files.length > 0) {
      form.files.forEach((f) => data.append("files", f));
    }

    try {
      if (editId) {
        await axios.put(`${API_URL}/api/news/${academy._id}/${editId}`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });
      } else {
        await axios.post(`${API_URL}/api/news/${academy._id}`, data, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
      setForm({ title: "", content: "", author: "", files: [] });
      setEditId(null);
      fetchNews();
    } catch (err) {
      console.error(err);
      alert("공지 저장 실패");
    }
  };

  // 삭제
  const handleDelete = async (_id) => {
    if (!window.confirm("정말 삭제하시겠습니까?")) return;
    try {
      await axios.delete(`${API_URL}/api/news/${academy._id}/${_id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchNews();
    } catch (err) {
      console.error(err);
      alert("공지 삭제 실패");
    }
  };

  // 수정
  const handleEdit = (n) => {
    setEditId(n._id);
    setForm({ title: n.title, content: n.content, author: n.author, files: [] });
  };

  return (
    <div style={{ maxWidth: 650, margin: "0 auto" }}>
      <h3>공지사항 관리</h3>
      <form onSubmit={handleSubmit} style={{ marginBottom: 24 }}>
        <input
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="제목"
          required
          style={{ marginRight: 7 }}
        />
        <input
          name="author"
          value={form.author}
          onChange={handleChange}
          placeholder="작성자"
          required
          style={{ marginRight: 7 }}
        />
        <textarea
          name="content"
          value={form.content}
          onChange={handleChange}
          placeholder="내용"
          required
          style={{ marginRight: 7 }}
        />
        <input
          name="files"
          type="file"
          onChange={handleChange}
          accept="image/*,.pdf,.doc,.docx,.hwp"
          multiple
        />
        <button type="submit">{editId ? "수정" : "등록"}</button>
      </form>

      <ul>
        {news.map((n) => (
          <li key={n._id} style={{ marginBottom: 16 }}>
            <b>{n.title}</b> ({n.author})<br />
            <span style={{ color: "#456" }}>{n.content}</span>
            {n.files && n.files.length > 0 && (
              <div style={{ marginTop: 5 }}>
                {n.files.map((f) => (
                  <div key={f.name}>
                    <a
                      href={`${API_URL}/api/news/${academy._id}/download/${f.name}`}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      [첨부파일: {f.originalName}]
                    </a>
                    {/.(jpg|jpeg|png|gif)$/i.test(f.name) && (
                      <img
                        src={`${API_URL}/api/news/${academy._id}/download/${f.name}`}
                        style={{ maxWidth: 120, marginTop: 5 }}
                        alt=""
                      />
                    )}
                  </div>
                ))}
              </div>
            )}
            <div>
              <button onClick={() => handleEdit(n)}>수정</button>
              <button onClick={() => handleDelete(n._id)}>삭제</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AdminNoticeManager;