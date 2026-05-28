import React, { useState, useEffect } from 'react';
import './CatalogoCortes.css';

function CatalogoCortes({ volver }) {
  const [cortes, setCortes] = useState([]);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {
    // Lista de archivos archivos que estab en la carpeta public
    const datosCortes = [
      { id: 1, nombre: "Fade", imagen: "/fade.jpg" },
      { id: 2, nombre: "Taper", imagen: "/Taper.jpg" },
      { id: 3, nombre: "Undercut", imagen: "/Undercut.jpg" },
      { id: 4, nombre: "Mullet", imagen: "/Mullet.jpg" },
      { id: 5, nombre: "Curly Crop Fade", imagen: "/Curly crop fade.jpg" },
      { id: 6, nombre: "Mochicano", imagen: "/Muchicano.jpg" }, 
      { id: 7, nombre: "Burst Fade", imagen: "/corte Burst Fade.jpg" },
      { id: 8, nombre: "Toer Fade", imagen: "/Jersy.jpg" } 
    ];
    setCortes(datosCortes);
  }, []);

  // Filtrado en tiempo real con el buscador
  const cortesFiltrados = cortes.filter(corte =>
    corte.nombre.toLowerCase().includes(busqueda.toLowerCase())
  );

  const handleGuardar = () => {
    alert("¡Corte seleccionado guardado con éxito!");
  };

  return (
    <div className="catalogo-wrapper">
      {/* Capa oscura superpuesta para el desenfoque */}
      <div className="catalogo-overlay"></div>

      <div className="catalogo-contenido">
        
        {/* Botón para regresar al menú usando tu estado de App.js */}
        <button onClick={volver} className="volver-btn">
          ← Volver al menú
        </button>

        <h2 className="titulo-seccion">Catalogo de cortes de cabello</h2>

        {/* Buscador central */}
        <div className="buscador-contenedor">
          <input 
            type="text" 
            placeholder="buscar" 
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            className="buscador-input"
          />
        </div>

        {/* Grid de círculos perfectos distribuidos */}
        <div className="circulos-grid">
          {cortesFiltrados.map((corte) => (
            <div key={corte.id} className="corte-item-circular">
              <div className="circulo-imagen">
                <img src={corte.imagen} alt="" />
              </div>
              <span className="corte-nombre-texto">{corte.nombre}</span>
            </div>
          ))}
        </div>

        {/* Botón Guardar inferior */}
        <div className="boton-contenedor">
          <button onClick={handleGuardar} className="btn-guardar">Guardar</button>
        </div>

      </div>
    </div>
  );
}

export default CatalogoCortes;