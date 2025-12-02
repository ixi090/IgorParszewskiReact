import React from "react";

export default function PrzedstawSie({ setImie }) {
  const klik = () => {
    const i = prompt("Jak masz na imię?");
    if (i) {
      setImie(i);
      localStorage.setItem("imie", i);
    }
  };

  return (
    <button className="btn btn-success btn-lg mt-2" onClick={klik}>
      Przedstaw się
    </button>
  );
}
