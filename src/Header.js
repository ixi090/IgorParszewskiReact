import React from "react";

export default function Header({ ciemny, setCiemny, fraza, setFraza }) {
  return (
    <div
      style={{
        width: "100%",
        padding: "10px 20px",
        background: ciemny ? "#1c1c1c" : "#ffffff",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 5px rgba(0,0,0,0.15)",
      }}
    >
  
      <div className="form-check form-switch">
        <input
          className="form-check-input"
          type="checkbox"
          checked={ciemny}
          onChange={(e) => setCiemny(e.target.checked)}
        />
      </div>


      <input
        className="form-control form-control-sm"
        style={{ width: "200px" }}
        placeholder="Szukaj..."
        value={fraza}
        onChange={(e) => setFraza(e.target.value)}
      />
    </div>
  );
}
