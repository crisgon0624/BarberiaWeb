import React from 'react';
import './App.css';
import MenuPrincipal from './components/MenuPrincipal'; // Importamos el menú que crearemos

/**
 * COMPONENTE PRINCIPAL: App
 * Este archivo actúa como el contenedor de nuestro Front-end. 
 */
function App() {
    return (
      <div className="App">    
      {/*Llamamos al componente del menú principal */}
      <MenuPrincipal />
      </div>
    );
}