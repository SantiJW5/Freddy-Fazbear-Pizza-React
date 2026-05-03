import React from 'react';


function Carrito({ carrito, eliminarProducto }) {
  const comprar = () => {
    alert('Compra exitosa');
  };

  const total = carrito.reduce((acumulado, producto) => {
    return acumulado + producto.precio;
  }, 0);

  return (
    <div className="carrito">
      <h3>Carrito</h3>

      {carrito.length === 0 ? (
        <p>Tu carrito está vacío</p>
      ) : (
        <>
          <ul>
            {carrito.map((producto, index) => (
              <li key={index}>
                <span>{producto.nombre} - ${producto.precio}</span>
                <button onClick={() => eliminarProducto(index)}>
                  Eliminar
                </button>
              </li>
            ))}
          </ul>

          <div className="carrito-total">
            <strong>Total: ${total}</strong>
          </div>

          <div className="carrito-botones">
            <button onClick={() => eliminarProducto('all')}>
              Vaciar carrito
            </button>

            <button onClick={comprar}>
              Compra
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Carrito;