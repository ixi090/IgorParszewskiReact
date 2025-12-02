import React, { useState, useEffect } from "react";
import Header from "./Header";
import Karty from "./Karty";
import PrzedstawSie from "./PrzedstawSie";

export default function App() {
  const gry = [
    ["Counter Strike 2", "FPS"],
    ["Civilization 6", "Strategia"],
    ["The Binding of Isaac", "Roguelike"],
    ["Barotrauma", "Koop"],
    ["Gothic", "RPG"],
    ["Hades", "Roguelike"],
    ["Stardew Valley", "Symulator"]
  ];

  const cytaty = ["Nawet nie było blisko","MUDRAPTROR WSZEDŁ!!!!!!!!","Witamy w teleturnieju 1z10","Do pokeballa","Jest agent 07"];
  const [fraza, setFraza] = useState("");
  const [imie, setImie] = useState("");
  const [ciemny, setCiemny] = useState(false);

  const losowy = cytaty[Math.floor(Math.random() * cytaty.length)];

  useEffect(() => {
    const i = localStorage.getItem("imie");
    if (i) setImie(i);

    const t = localStorage.getItem("ciemny");
    if (t === "true") setCiemny(true);
  }, []);

  useEffect(() => {
    document.body.style.backgroundColor = ciemny ? "#121212" : "#f0f0f0";
    document.body.style.color = ciemny ? "white" : "black";
    localStorage.setItem("ciemny", ciemny);
  }, [ciemny]);

  return (
    <div className={ciemny ? "text-light" : "text-dark"}>


      <Header
        ciemny={ciemny}
        setCiemny={setCiemny}
        fraza={fraza}
        setFraza={setFraza}
      />

      <div className="container">
        <div
          className="text-center py-3 my-4 rounded shadow"
          style={{
            background: ciemny ? "#1c1c1c" : "white",
            fontSize: "2rem",
            fontWeight: "bold",
            letterSpacing: "2px",
            border: "2px solid #6c757d",
          }}
        >
          Portal o grach
        </div>

        <Karty
          gry={gry.filter((g) =>
            g[0].toLowerCase().includes(fraza.toLowerCase())
          )}
          ciemny={ciemny}
        />
      </div>

      <div
        style={{
          width: "100vw",
          marginTop: "30px",
          padding: "20px 20px",
          background: ciemny ? "#2c2c2c" : "white",
          boxShadow: "0 -2px 8px rgba(0,0,0,0.15)",
        }}
      >
        <div className="text-center">
          <p><b>Cytat dnia:</b> {losowy}</p>
          {imie && <p>Witaj ponownie, <b>{imie}</b>!</p>}
          <PrzedstawSie setImie={setImie} />
        </div>
      </div>
    </div>
  );
}
