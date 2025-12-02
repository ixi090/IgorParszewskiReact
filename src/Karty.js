import React from "react";

export default function Karty({ gry, ciemny }) {
  const kolory = {
    "Counter Strike 2": "linear-gradient(135deg, #ffb347, #ffcc33)",
    "Civilization 6": "linear-gradient(135deg, #c2b280, #e6d8a3)",
    "The Binding of Isaac": "linear-gradient(135deg, #e9d5b5, #cfc2a4)",
    "Barotrauma": "linear-gradient(135deg, #4ecdc4, #1a535c)",
    "Gothic": "linear-gradient(135deg, #003f7f, #001f4d)",        
    "Hades": "linear-gradient(135deg, #ff6b6b, #ff4d4d)",          
    "Stardew Valley": "linear-gradient(135deg, #81c784, #4caf50)"  
  };

  return (
    <div className="d-flex flex-column gap-3">
      {gry.map((g, i) => {
        const kolor = kolory[g[0]];

        return (
          <div
            key={i}
            className="p-3 rounded shadow"
            style={{
              background: ciemny ? "#1c1c1c" : kolor,
              color: ciemny ? "white" : "black",
            }}
          >
            <h4>{g[0]}</h4>
            <p className="mb-2">{g[1]}</p>

            <button
              className="btn btn-outline-light mt-2"
              onClick={() => alert("Może kiedyś")}
            >
              Więcej
            </button>
          </div>
        );
      })}
    </div>
  );
}
