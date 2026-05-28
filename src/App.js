import React from 'react';
import '../App.css';
import { useNavigate } from 'react-router-dom'; // Importo la herramienta para navegar

function MenuPrincipal() {
    // Mi herramienta para moverme entre las rutas de App.js
    const navigate = useNavigate();

    // La lista de opciones con su ruta correspondiente
    const opciones = [
        { id: 'catalogo', nombre: "Catálogo de cortes", icono: "img1.png", ruta: '/catalogo' },
        { id: 'servicios', nombre: "servicios", icono: "img2.png", ruta: '/servicios' },
        { id: 'inventario', nombre: "Inventario de Insumos", icono: "img3.png", ruta: '/inventario' },
        { id: 'agendar', nombre: "Agendar Cita", icono: "img4.png", ruta: '/agendar-cita' },
        { id: 'cancelar', nombre: "Cancelar Cita", icono: "img5.png", ruta: '/cancelar-cita' },
        { id: 'notificaciones', nombre: "Notificaciones", icono: "img6.png", ruta: '/notificaciones' },
        { id: 'encuesta', nombre: "Encuesta de satisfacción", icono: "img7.png", ruta: '/encuesta' }
    ];

    // Función para manejar el clic
    const manejarClic = (opcion) => {
        // Solo deja entrar a los 3 que componentes que se priorizaron, los demás tiran alerta
        if (opcion.id === 'catalogo' || opcion.id === 'servicios' || opcion.id === 'agendar') {
            navigate(opcion.ruta); // Esto cambia la URL y App.js muestra el componente
        } else {
            alert("Este módulo todavía lo estoy trabajando.");
        }
    };

    return (
        <div className="fondo-gris">
            <h1 className="titulo-principal">Menú Principal</h1>
            <div className="menu-grid">
                {opciones.map((opcion) => (
                    <div 
                        key={opcion.id} 
                        className="menu-card" 
                        onClick={() => manejarClic(opcion)}
                        style={{ cursor: (opcion.id === 'catalogo' || opcion.id === 'servicios' || opcion.id === 'agendar') ? 'pointer' : 'default' }}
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
                ))}
            </div>
        </div>
    );
}

export default MenuPrincipal;