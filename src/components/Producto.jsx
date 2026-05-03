import React from 'react';

function Producto({ nombre, precio, imagen }) {
  return (
    <div className="producto-card">
      <div className="producto-img">
        <img src={imagen} alt={nombre} />
      </div>
      <h3>{nombre}</h3>
      <p>${precio}</p>
    </div>
  );
}

export default Producto;