import { useState } from 'react';
import './Navbar.css';

// Dejamos el logo desactivado por ahora para que no te tire error de que falta el archivo
// import logoImg from '../assets/branding/logo.svg'; 

import usuarioImg from '../assets/iconos/usuario.jpg';
import carritoImg from '../assets/iconos/carrito.png'; 
import logolubckerImg from '../assets/iconos/logolubcker.png';

const Navbar = () => {
  // Tres estados simples: o están en true (abierto) o en false (cerrado)
  const [menuLateral, setMenuLateral] = useState(false);
  const [menuUsuario, setMenuUsuario] = useState(false);
  const [menuCarrito, setMenuCarrito] = useState(false);

  return (
    <>
      <nav className="navbar">
        
        {/* PARTE IZQUIERDA: Menú hamburguesa y Logo */}
        <div className="navbar-left">
          <div className="hamburger" onClick={() => setMenuLateral(!menuLateral)}>
            <span className="line"></span>
            <span className="line"></span>
            <span className="line"></span>
          </div>
          
          {/* BOTON LOGO */}
          <div className="logo-lubcker">
            <img 
              src={logolubckerImg} 
              alt="Logo principal" 
              className="logo-lubcker-img" 
            />
          </div>
        </div>

        {/* PARTE CENTRAL: Buscador */}
        <div className="navbar-center">
          <input type="text" placeholder="Buscar..." className="search-bar" />
        </div>

        {/* PARTE DERECHA: Tus iconos con sus ventanitas */}
        <div className="navbar-right">
          
          {/* BOTÓN DE USUARIO */}
          <div className="icon-box">
            <img 
              src={usuarioImg} 
              alt="Usuario" 
              className="nav-icon-login" 
              onClick={() => setMenuUsuario(!menuUsuario)} 
            />
            {/* Si menuUsuario es true, se muestra este cuadrito */}
            {menuUsuario === true && (
              <div className="ventanita-flotante">
                <button>Iniciar Sesión</button>
                <button>Registrarse</button>
              </div>
            )}
          </div>

          {/* BOTÓN DE CARRITO */}
          <div className="icon-box">
            <img 
              src={carritoImg} 
              alt="Carrito" 
              className="nav-icon-carrito" 
              onClick={() => setMenuCarrito(!menuCarrito)} 
            />
            <span className="numero-carrito">0</span>
            
            {/* Si menuCarrito es true, se muestra este cuadrito */}
            {menuCarrito === true && (
              <div className="ventanita-flotante">
                <h4>Tu Carrito</h4>
                <p>No hay productos todavía.</p>
                <button>Ver Carrito</button>
              </div>
            )}
          </div>

        </div>
      </nav>

      {/* MENÚ LATERAL (SIDEBAR) */}
      {menuLateral === true && (
        <div className="menu-lateral">
          <button className="btn-cerrar" onClick={() => setMenuLateral(false)}>X</button>
          <ul>
            <li>Inicio</li>
            <li>Productos</li>
            <li>Categorías</li>
          </ul>
        </div>
      )}
    </>
  );
};

export default Navbar;