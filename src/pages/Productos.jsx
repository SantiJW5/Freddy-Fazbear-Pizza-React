import React from 'react';
import Producto from '../components/Producto';
import Carrito from '../components/Carrito';

const listaProductos = [
  { id: 1, nombre: 'Freddy Plush', precio: 20, imagen: '/img/freddy.jpg' },
  { id: 2, nombre: 'Bonnie Plush', precio: 18, imagen: '/img/bonnie.jpg' },
  { id: 3, nombre: 'Chica Plush', precio: 19, imagen: '/img/chica.jpg' },
  { id: 4, nombre: 'Foxy Plush', precio: 22, imagen: '/img/foxy.jpg' },
  { id: 5, nombre: 'Puppet Plush', precio: 25, imagen: '/img/puppet.jpg' },
  { id: 6, nombre: 'Springtrap Plush', precio: 28, imagen: '/img/springtrap.jpg' },
  { id: 7, nombre: 'Golden Freddy Plush', precio: 30, imagen: '/img/golden.jpg' },
  { id: 8, nombre: 'Glamrock Freddy Plush', precio: 27, imagen: '/img/glamrock.jpg' },
];

function Productos({ carrito, setCarrito }) {
  const agregarAlCarrito = (producto) => {
    setCarrito([...carrito, producto]);
  };

  const eliminarProducto = (index) => {
    if (index === 'all') {
      setCarrito([]);
    } else {
      const nuevo = carrito.filter((_, i) => i !== index);
      setCarrito(nuevo);
    }
  };

  return (
    <div className="productos-page">
      <h2>Peluches de la Saga</h2>

      <div className="productos-container">
        {listaProductos.map((p) => (
          <div key={p.id} className="producto-wrap">
            <Producto
              nombre={p.nombre}
              precio={p.precio}
              imagen={p.imagen}
            />
            <button onClick={() => agregarAlCarrito(p)}>
              Agregar al carrito
            </button>
          </div>
        ))}
      </div>

      <Carrito carrito={carrito} eliminarProducto={eliminarProducto} />
    </div>
  );
}

export default Productos;