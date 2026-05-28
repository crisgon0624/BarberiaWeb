import React, { useState, useEffect } from 'react';
import './Servicios.css';

function Servicios({ volver }) {
  const [servicios, setServicios] = useState([]);

  useEffect(() => {
    const datosServicios = [
      { id: 1, nombre: "Corte de cabello", precio: "$15.000" },
      { id: 2, nombre: "Corte + Barba", precio: "$25.000" },
      { id: 3, nombre: "Afeitado premium", precio: "$20.000" },
      { id: 4, nombre: "Tratamiento capilar", precio: "$12.000" },
      { id: 5, nombre: "Lavado capilar", precio: "$8.000" },
      { id: 6, nombre: "Masaje capilar", precio: "$10.000" }
    ];
    setServicios(datosServicios);
  }, []);

  const handleGuardar = () => {
    alert("¡Servicios seleccionados guardados!");
  };

  return (
    <div className="servicios-wrapper">
      {/* Fondo oscuro con desenfoque */}
      <div className="servicios-overlay"></div>

      <div className="servicios-contenido">
        
        {/* Botón para regresar al menú principal */}
        <button onClick={volver} className="volver-btn-servicios">
          ← Volver al menú
        </button>

        {/* Caja central flotante oscura */}
        <div className="tarjeta-central-servicios">
          
          <h2 className="titulo-seccion-servicios">Servicios</h2>

          {/* Listado de las barras blancas */}
          <div className="lista-servicios-container">
            {servicios.map((servicio) => (
              <div key={servicio.id} className="tarjeta-blanca-servicio">
                <span className="servicio-txt-nombre">{servicio.nombre}</span>
                <span className="servicio-txt-precio">{servicio.precio}</span>
              </div>
            ))}
          </div>

          {/* Botón azul Guardar */}
          <div className="boton-contenedor-servicios">
            <button onClick={handleGuardar} className="btn-guardar-servicios">
              Guardar
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

export default Servicios;