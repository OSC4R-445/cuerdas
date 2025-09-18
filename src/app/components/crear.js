"use client";
import { useState } from "react";
import Image from "next/image";

export default function Crear({ onSearch, initialQuery }) {
  const [inputValue, setInputValue] = useState(initialQuery);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (inputValue.trim().length < 3) {
      setError("La búsqueda debe tener al menos 3 caracteres.");
      return;
    }
    setError("");
    onSearch(inputValue);
  };

  return (
    <div className="Crear">
      <Image
        src="/img/pfp.png"
        width={50}
        height={50}
        alt="pfp"
        className="pfpMain"
      />
      <form onSubmit={handleSubmit} style={{ width: '100%', display: 'flex' }}>
        <input 
          placeholder="Buscar en Pexels..." 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="form-control"
        />
        <button type="submit" className="btn btn-primary">
          Buscar
        </button>
      </form>
      {error && <p style={{ color: 'red', marginLeft: '60px' }}>{error}</p>}
    </div>
  );
}