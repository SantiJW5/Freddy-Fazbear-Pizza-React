import React from 'react';

function Contacto() {
  return (
    <div className="contacto-page">
      <div className="contacto-box">
        <h2>Contacto</h2>
        <p className="contacto-descripcion">
          ¡Bienvenido a la tienda oficial de peluches de Freddy Fazbear Pizza!
          Si deseas más información sobre nuestros productos, pedidos especiales
          o promociones, puedes contactarnos por cualquiera de estos medios.
        </p>

        <div className="contacto-imagenes">
          <img
            src="/img/freddy-plush.jpg"
            alt="Peluche de Freddy Fazbear"
          />
          <img
            src="/img/bonnie-plush.jpg"
            alt="Peluche de Bonnie"
          />
        </div>

        <div className="contacto-info">
          <p><strong>Email:</strong> ffpizza.store@gmail.com</p>
          <p><strong>Teléfono:</strong> +1 (555) 87-1987</p>
          <p><strong>Instagram:</strong> @ffpizza_plushshop</p>
          <p><strong>Facebook:</strong> Freddy Fazbear Plush Store</p>
          <p><strong>TikTok:</strong> @fazbearplushworld</p>
          <p><strong>X:</strong> @FazbearPlush</p>
        </div>
      </div>
    </div>
  );
}

export default Contacto;