import React, { useState } from 'react';
import './AgendarCita.css';

function AgendarCita({ volver }) {
  // Estados para capturar cada campo del formulario
  const [servicio, setServicio] = useState("");
  const [barbero, setBarbero] = useState("");
  const [fecha, setFecha] = useState("");
  const [hora, setHora] = useState("");
  const [observaciones, setObservaciones] = useState("");

  // Objeto para mapear los precios automáticamente según el servicio seleccionado
  const preciosServicios = {
    "Corte de cabello": "$15.000",
    "Corte + Barba": "$25.000",
    "Afeitado premium": "$20.000",
    "Tratamiento capilar": "$12.000",
    "Lavado capilar": "$8.000",
    "Masaje capilar": "$10.000"
  };

  const handleGuardar = (e) => {
    e.preventDefault();
    if (!servicio || !barbero || !fecha || !hora) {
      alert("Por favor, completa los campos principales para agendar la cita.");
      return;
    }
    alert(`¡Cita agendada con éxito para el día ${fecha} a las ${hora}!`);
  };

  return (
    <div className="agendar-wrapper">
      <div className="agendar-overlay"></div>

      <div className="agendar-contenido">
        
        {/* Botón Volver arriba alineado a la izquierda */}
        <button onClick={volver} className="volver-btn-agendar">
          ← Volver al menú
        </button>

        {/* Contenedor Principal Oscuro */}
        <div className="tarjeta-central-agendar">
          <h2 className="titulo-agendar">Agendar Cita</h2>

          <form onSubmit={handleGuardar} className="formulario-agendar">
            
            {/* Fila de 2 Columnas: Servicio y Barbero */}
            <div className="fila-formulario">
              <div className="grupo-campo">
                <label>Tipo de servicio</label>
                <select value={servicio} onChange={(e) => setServicio(e.target.value)}>
                  <option value="">Seleccione...</option>
                  <option value="Corte de cabello">Corte de cabello</option>
                  <option value="Corte + Barba">Corte + Barba</option>
                  <option value="Afeitado premium">Afeitado premium</option>
                  <option value="Tratamiento capilar">Tratamiento capilar</option>
                  <option value="Lavado capilar">Lavado capilar</option>
                  <option value="Masaje capilar">Masaje capilar</option>
                </select>
              </div>

              <div className="grupo-campo">
                <label>Barbero</label>
                <select value={barbero} onChange={(e) => setBarbero(e.target.value)}>
                  <option value="">Seleccione...</option>
                  <option value="Carlos Gómez">Carlos Gómez</option>
                  <option value="Andrés Mendoza">Andrés Mendoza</option>
                  <option value="Mateo Silva">Mateo Silva</option>
                </select>
              </div>
            </div>

            {/* Fila de 2 Columnas: Fecha y Hora */}
            <div className="fila-formulario">
              <div className="grupo-campo">
                <label>Fecha</label>
                <input 
                  type="date" 
                  value={fecha} 
                  onChange={(e) => setFecha(e.target.value)} 
                />
              </div>

              <div className="grupo-campo">
                <label>Hora</label>
                <select value={hora} onChange={(e) => setHora(e.target.value)}>
                  <option value="">Seleccione...</option>
                  <option value="08:00 AM">08:00 AM</option>
                  <option value="09:00 AM">09:00 AM</option>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="02:00 PM">02:00 PM</option>
                  <option value="03:00 PM">03:00 PM</option>
                  <option value="04:00 PM">04:00 PM</option>
                  <option value="05:00 PM">05:00 PM</option>
                </select>
              </div>
            </div>

            {/* Fila Completa: Observaciones */}
            <div className="grupo-campo ancho-completo">
              <label>Observaciones</label>
              <textarea 
                placeholder="Detalles adicionales..."
                value={observaciones}
                onChange={(e) => setObservaciones(e.target.value)}
                rows="3"
              ></textarea>
            </div>

            {/* Botón de Enviar */}
            <div className="boton-contenedor-agendar">
              <button type="submit" className="btn-guardar-agendar">
                Guardar
              </button>
            </div>
          </form>

          {/* Caja Blanca Inferior: Resumen de la Cita */}
          <div className="resumen-cita-container">
            <h3>Resumen de la Cita</h3>
            <div className="resumen-linea">
              <strong>Servicio:</strong> <span>{servicio || "---"}</span>
            </div>
            <div className="resumen-linea">
              <strong>Barbero:</strong> <span>{barbero || "---"}</span>
            </div>
            <div className="resumen-linea">
              <strong>Fecha:</strong> <span>{fecha || "---"}</span>
            </div>
            <div className="resumen-linea">
              <strong>Hora:</strong> <span>{hora || "---"}</span>
            </div>
            <div className="resumen-linea">
              <strong>Precio:</strong> <span>{preciosServicios[servicio] || "---"}</span>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

export default AgendarCita;