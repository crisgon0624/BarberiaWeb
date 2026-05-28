import React from 'react';
import '../App.css';

// Recibimos 'alSeleccionarModulo' desde App.js
function MenuPrincipal({ alSeleccionarModulo }) {
    
    // Lista de opciones fija con los nombres e íconos de tu diseño
    const opciones = [
        { id: 'catalogo', nombre: "Catálogo de cortes", icono: "img1.png" },
        { id: 'servicios', nombre: "Servicios", icono: "img2.png" },
        { id: 'inventario', nombre: "Inventario de Insumos", icono: "img3.png" },
        { id: 'agendar', nombre: "Agendar Cita", icono: "img4.png" },
        { id: 'cancelar', nombre: "Cancelar Cita", icono: "img5.png" },
        { id: 'notificaciones', nombre: "Notificaciones", icono: "img6.png" },
        { id: 'encuesta', nombre: "Encuesta de satisfacción", icono: "img7.png" }
    ];

    // Manejador de clics limpio
    const manejarClic = (id) => {
        // Si el usuario elige uno de los 3 módulos activos, le avisa a App.js
        if (id === 'catalogo' || id === 'servicios' || id === 'agendar') {
            alSeleccionarModulo(id);
            return;
        }

        // Alerta para los módulos de las siguientes fases
        alert("Este módulo todavía lo estoy trabajando.");
    };

    return (
        <div className="fondo-gris">
            <h1 className="titulo-principal">Menú Principal</h1>
            <div className="menu-grid">
               
                {opciones.map((opcion) => {
                    const esActivo = opcion.id === 'catalogo' || opcion.id === 'servicios' || opcion.id === 'agendar';
                    
                    return (
                        <div 
                            key={opcion.id} 
                            className="menu-card" 
                            onClick={() => manejarClic(opcion.id)}
                            style={{ cursor: esActivo ? 'pointer' : 'default' }}
                        >
                            <div className="contenedor-icono">
                                <img 
                                    src={`/${opcion.icono}`} 
                                    alt={opcion.nombre} 
                                    className="icono-img" 
                                />   
                            </div>
                            <p>{opcion.nombre}</p>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export default MenuPrincipal;

