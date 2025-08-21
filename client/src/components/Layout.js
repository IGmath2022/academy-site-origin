import React, { useContext } from "react";
import NavBar from "./NavBar";
import FloatingContact from "./FloatingContact";
import { Outlet } from "react-router-dom";
import { AcademyContext } from "../App";

function Layout({ hideNavBar }) {
  const academy = useContext(AcademyContext);

  if (!academy) {
    return (
      <div style={{ textAlign: "center", padding: 50 }}>
        학원 정보를 불러오는 중입니다...
      </div>
    );
  }

  return (
    <>
      {/* 학원 설정에 따라 NavBar 표시 */}
      {!hideNavBar && academy.settings?.navbar !== false && (
        <NavBar logo={academy.logo} color={academy.color} />
      )}

      <div style={{ minHeight: "80vh" }}>
        <Outlet /> {/* 실제 Route 페이지 출력 */}
      </div>

      {/* 학원 설정에 따라 FloatingContact 표시 */}
      {!hideNavBar && academy.settings?.contact !== false && <FloatingContact />}
    </>
  );
}

export default Layout;