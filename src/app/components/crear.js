"use client";
import { useState } from "react";
import Image from "next/image";

export default function Crear() {
  const [showCrearModal, setShowCrearModal] = useState(false);
  const [hiloText, setHiloText] = useState("");

  const handleCrearModal = () => {
    setShowCrearModal(!showCrearModal);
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
      <input placeholder="Iniciar un hilo..." onFocus={handleCrearModal} />
      <button type="button" className="btn btn-secondary">
        Publicar
      </button>

      {showCrearModal && ( //copia y pega del otro
        <div className="modal" style={{ display: "block" }}>
          <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Crear un Hilo</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={handleCrearModal}
                ></button>
              </div>
              <div className="modal-body">
                {/* Contenido del modal para crear el hilo */}
                <div className="d-flex align-items-center mb-3">
                  <Image
                    src="/img/pfp.png"
                    width={50}
                    height={50}
                    alt="pfp"
                    className="pfpMain me-2"
                  />
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Escribe tu hilo..."
                    value={hiloText}
                    onChange={(e) => setHiloText(e.target.value)}
                  />
                </div>
                <div className="text-start">
                  <h4 className="bi bi-paperclip"></h4>
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={hiloText.trim().length === 0}
                >
                  Publicar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
