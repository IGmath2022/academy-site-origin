import React, { useEffect, useRef, useContext } from "react";
import { AcademyContext } from "../App";

function KakaoMap() {
  const academy = useContext(AcademyContext);
  const mapRef = useRef();

  useEffect(() => {
    if (!academy) return;

    const script = document.createElement("script");
    script.src =
      "//dapi.kakao.com/v2/maps/sdk.js?appkey=62eaef5cdf4fff97f7b8ef5b4379b6c2&autoload=false";
    script.async = true;
    script.onload = () => {
      window.kakao.maps.load(() => {
        const lat = academy.lat || 37.50125;
        const lng = academy.lng || 127.060036;

        const map = new window.kakao.maps.Map(mapRef.current, {
          center: new window.kakao.maps.LatLng(lat, lng),
          level: 3,
        });

        new window.kakao.maps.Marker({
          map,
          position: new window.kakao.maps.LatLng(lat, lng),
        });
      });
    };
    document.head.appendChild(script);
  }, [academy]);

  if (!academy) return null;

  return (
    <div>
      <div
        ref={mapRef}
        style={{
          width: "100%",
          height: 350,
          borderRadius: 12,
          margin: "16px 0",
        }}
      />
      <div style={{ textAlign: "right" }}>
        <a
          href={`https://map.kakao.com/link/to/${academy.name},${academy.lat || 37.50125},${academy.lng || 127.060036}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            background: "#FEE500",
            color: "#181600",
            fontWeight: "bold",
            padding: "8px 18px",
            borderRadius: 20,
            textDecoration: "none",
            marginTop: 10,
          }}
        >
          카카오맵 길찾기
        </a>
      </div>
    </div>
  );
}

export default KakaoMap;