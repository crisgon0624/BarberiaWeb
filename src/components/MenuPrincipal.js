import React from 'react';
import '../App.css';
// Importamos la imagen de fondo de la barbería para el menú
import fondoBarberia from '../assets/barberia.jpg'; 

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
        /* Inyectamos la imagen 'barberia.jpg' dinámicamente como fondo del contenedor principal */
        <div 
            className="fondo-gris" 
            style={{ backgroundImage: `url(${fondoBarberia})` }}
        >
            <h1 className="titulo-principal">Menú Principal</h1>
            <div className="menu-grid">
               
                {opciones.map((opcion) => {
                    // Validamos cuáles son los tres módulos habilitados para esta entrega
                    const esActivo = opcion.id === 'catalogo' || opcion.id === 'servicios' || opcion.id === 'agendar';
                    
                    return (
                        <div 
                            key={opcion.id} 
                            className="menu-card" 
                            onClick={() => manejarClic(opcion.id)}
                            /* Si el módulo está activo muestra la mano, si no, el cursor normal */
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