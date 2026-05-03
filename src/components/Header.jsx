import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Header({ carrito }) {
  const navigate = useNavigate();

  const handleRegistro = () => {
    navigate('/registro');
  };

  const handleLogin = () => {
    alert('Inicio de sesión');
  };

  return (
    <header>
      <div className="header-inner">
        <div className="logo">
          <img
            src="/img/logo.webp"
            alt="Freddy"
            className="logo-img"
          />
          <h1>Freddy Fazbear Pizza</h1>
        </div>

        <nav>
          <Link to="/">Inicio</Link>
          <Link to="/productos">Productos</Link>
          <Link to="/contacto">Contacto</Link>
          <span className="cart-badge">🛒 {carrito.length}</span>

          <button className="header-btn" onClick={handleRegistro}>
            Registro
          </button>

          <button className="header-btn" onClick={handleLogin}>
            Iniciar sesión
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;