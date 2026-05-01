import React from 'react'

/**
 * COMPONENTE: MenuPrincipal
 * Este componente renderiza la cuadricula de la barberia
 * siguiendo el diseño del prototipo móvil.
 */
function MenuPrincipal() {
    //Definimos las obcuiones del menú basadas en tu diseño
    const opciones = [
        "Catalogo de cortes", "servicios", "Agendar Cita",
        "Cancelar Cita", "Notificaciones", "Inventario de Insumos",
        "Encuenta de satisfacción"    
    ];
    
    return (
            <div className="menu-grid"> 
                {opciones.map((opcion, index) => (
                   <div key={index} className="menu-card"> 
                   <div className="icono-placeholder"></div>
                   <p>{opcion}</p>
                </div>
            ))}
            </div>
       );
    }
    
    export default MenuPrincipal;