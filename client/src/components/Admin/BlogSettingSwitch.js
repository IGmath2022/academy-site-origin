import React, { useContext, useState } from "react";
import api from "../../api";
import { AcademyContext } from "../../App";

function BlogSettingSwitch() {
  const academy = useContext(AcademyContext);
  const [show, setShow] = useState(academy?.settings?.blog || false);
  const [loading, setLoading] = useState(false);

  if (!academy) return <div>학원 정보를 불러오는 중...</div>;

  const handleChange = async (e) => {
    const checked = e.target.checked;
    setShow(checked);

    try {
      setLoading(true);
      await api.put(`/academy/${academy._id}/settings`, {
        settings: { ...academy.settings, blog: checked }
      });
      alert("블로그 설정이 변경되었습니다.");
    } catch (err) {
      console.error(err);
      alert("설정 변경 실패");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ margin: "18px 0" }}>
      <label style={{ fontWeight: 700 }}>
        <input
          type="checkbox"
          checked={show}
          disabled={loading}
          onChange={handleChange}
          style={{ marginRight: 8 }}
        />
        네이버 블로그 새글 홈페이지에 노출
      </label>
    </div>
  );
}

export default BlogSettingSwitch;