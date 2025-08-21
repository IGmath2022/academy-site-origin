import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import { API_URL } from "../api";
import { AcademyContext } from "../App";

function Materials() {
  const academy = useContext(AcademyContext);
  const [materials, setMaterials] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const fetchMaterials = async () => {
    if (!academy?._id) return;
    try {
      const res = await axios.get(`${API_URL}/api/materials/${academy._id}`, {
        headers: { Authorization: token ? `Bearer ${token}` : "" },
      });
      setMaterials(res.data);
    } catch {
      setError("자료를 불러오지 못했습니다.");
    }
  };

  useEffect(() => {
    fetchMaterials();
  }, [academy]);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!academy?._id || !file) return;
    setLoading(true);
    try {
      const form = new FormData();
      form.append("file", file);

      await axios.post(`${API_URL}/api/materials/${academy._id}`, form, {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      });
      setFile(null);
      fetchMaterials();
    } catch {
      setError("업로드 실패");
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!academy?._id) return;
    if (!window.confirm("삭제하시겠습니까?")) return;
    try {
      await axios.delete(`${API_URL}/api/materials/${academy._id}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchMaterials();
    } catch {
      setError("삭제 실패");
    }
  };

  const handleDownload = async (id, filename) => {
    if (!academy?._id) return;
    try {
      const res = await axios.get(
        `${API_URL}/api/materials/${academy._id}/download/${id}`,
        {
          responseType: "blob",
          headers: { Authorization: token ? `Bearer ${token}` : "" },
        }
      );
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", filename);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch {
      setError("다운로드 실패");
    }
  };

  return (
    <div
      className="container"
      style={{
        maxWidth: 520,
        margin: "48px auto",
        padding: "34px 5vw",
        background: "#fff",
        borderRadius: 16,
        boxShadow: "0 2px 18px #0001",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>자료실</h2>
      {error && (
        <p style={{ color: "#e14", textAlign: "center" }}>{error}</p>
      )}

      {/* 관리자만 업로드 */}
      {role === "admin" && (
        <form
          onSubmit={handleUpload}
          style={{ marginBottom: 20, textAlign: "center" }}
        >
          <input
            type="file"
            onChange={(e) => setFile(e.target.files[0])}
            style={{ marginBottom: 10 }}
          />
          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "8px 18px",
              background: "#226ad6",
              color: "#fff",
              border: "none",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            {loading ? "업로드 중..." : "업로드"}
          </button>
        </form>
      )}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {materials.map((m) => (
          <li
            key={m._id}
            style={{
              marginBottom: 12,
              padding: "10px 12px",
              border: "1px solid #eee",
              borderRadius: 8,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span>{m.originalName || m.filename}</span>
            <div>
              <button
                onClick={() => handleDownload(m._id, m.originalName)}
                style={{
                  marginRight: 8,
                  background: "#4a7",
                  color: "#fff",
                  border: "none",
                  padding: "6px 12px",
                  borderRadius: 6,
                  cursor: "pointer",
                }}
              >
                다운로드
              </button>
              {role === "admin" && (
                <button
                  onClick={() => handleDelete(m._id)}
                  style={{
                    background: "#e33",
                    color: "#fff",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: 6,
                    cursor: "pointer",
                  }}
                >
                  삭제
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Materials;