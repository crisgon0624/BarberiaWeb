import React, { useState } from 'react';
import MenuPrincipal from './components/MenuPrincipal';
import CatalogoCortes from './components/CatalogoCortes';
import Servicios from './components/Servicios';
import AgendarCita from './components/AgendarCita';
import './App.css';

/**
 * Componente Raíz Principal - BarberiaNet
 * Autor: Cristian Yanir Gonzalez Banguero
 * Ficha: 3134560 - SENA (Fase Ejecución)
 * * Este es el componente maestro de mi aplicación. Aquí controlo toda la 
 * navegación del Front-end usando estados de React para intercambiar las vistas 
 * de forma dinámica en entorno web.
 */
function App() {
  // Definí este estado para controlar cuál de los tres módulos se muestra en pantalla
  // Los valores que manejo son: 'menu', 'catalogo', 'servicios' y 'agendar'
  const [pantallaActual, setPantallaActual] = useState('menu');

  /**
   * Creé esta función para renderizar condicionalmente mis componentes.
   * Dependiendo del valor del estado, inyecto la interfaz correspondiente 
   * y le paso la función para que el usuario pueda regresar al menú principal.
   */
  const renderizarModulo = () => {
    switch (pantallaActual) {
      case 'catalogo':
        // Cargo el catálogo de cortes y le paso el método para volver
        return <CatalogoCortes volver={() => setPantallaActual('menu')} />;
      case 'servicios':
        // Cargo la lista de precios que se conecta con mi backend en Spring Boot
        return <Servicios volver={() => setPantallaActual('menu')} />;
      case 'agendar':
        // Cargo el formulario de reservas con el validador del celular
        return <AgendarCita volver={() => setPantallaActual('menu')} />;
      case 'menu':
      default:
        // Si no hay módulo activo, muestro mi cuadrícula de tarjetas del menú
        return (
          <MenuPrincipal 
            alSeleccionarModulo={(modulo) => setPantallaActual(modulo)} 
          />
        );
    }
  };

  return (
    // Aplico mi clase global de CSS que mantiene fija la imagen de fondo
    <div className="fondo-gris">
      {/* Llamo a mi función para que dibuje en pantalla el módulo que seleccioné */}
      {renderizarModulo()}
    </div>
  );
}

export default App;