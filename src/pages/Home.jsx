import React from 'react';

function Home() {
  return (
    <div className="home">
      <h2>
        Bienvenido a <span>Freddy Fazbear Pizza</span>
      </h2>
      <p className="home-intro">
        Encuentra peluches inspirados en los animatrónicos más icónicos de
        Five Nights at Freddy’s. Cada uno representa personajes de juegos
        distintos de la saga, desde los clásicos del primer restaurante hasta
        versiones más oscuras y misteriosas.
      </p>

      <div className="home-info">
        <div className="home-card">
          <h3>Freddy Fazbear</h3>
          <p>
            Basado en <strong>Five Nights at Freddy’s 1</strong>. Freddy es el
            animatrónico principal de la franquicia y uno de los personajes más
            reconocibles. Su peluche representa la versión clásica del oso que
            aparece en el primer juego.
          </p>
        </div>

        <div className="home-card">
          <h3>Bonnie</h3>
          <p>
            También viene de <strong>Five Nights at Freddy’s 1</strong>. Bonnie
            es el conejo animatrónico de la banda original. Es conocido por su
            aspecto inquietante y por ser uno de los personajes más recordados
            por los jugadores.
          </p>
        </div>

        <div className="home-card">
          <h3>Chica</h3>
          <p>
            Inspirada en <strong>Five Nights at Freddy’s 1</strong>. Chica forma
            parte del grupo original de animatrónicos del restaurante Freddy
            Fazbear’s Pizza. Su diseño en peluche busca mostrar su versión más
            tierna, pero manteniendo su identidad.
          </p>
        </div>

        <div className="home-card">
          <h3>Foxy</h3>
          <p>
            Personaje de <strong>Five Nights at Freddy’s 1</strong>. Foxy es uno
            de los favoritos de los fans por su estilo de pirata y su
            personalidad distinta frente al resto de animatrónicos. Su peluche
            es ideal para quienes prefieren personajes más llamativos.
          </p>
        </div>

        <div className="home-card">
          <h3>Golden Freddy</h3>
          <p>
            Inspirado en las apariciones misteriosas de
            <strong> Five Nights at Freddy’s 1</strong>. Es uno de los
            personajes más enigmáticos de la saga y suele llamar la atención de
            quienes conocen el lore de FNAF.
          </p>
        </div>

        <div className="home-card">
          <h3>The Puppet / Marionette</h3>
          <p>
            Basado en <strong>Five Nights at Freddy’s 2</strong>. Este personaje
            destaca por su diseño diferente y por su gran importancia dentro de
            la historia de la franquicia. Su peluche tiene un estilo más
            especial y coleccionable.
          </p>
        </div>

        <div className="home-card">
          <h3>Springtrap</h3>
          <p>
            Inspirado en <strong>Five Nights at Freddy’s 3</strong>. Es uno de
            los animatrónicos más oscuros de la saga. Este peluche está pensado
            para fans que prefieren diseños más terroríficos y ligados al lore.
          </p>
        </div>

        <div className="home-card">
          <h3>Glamrock Freddy</h3>
          <p>
            Basado en <strong>Five Nights at Freddy’s: Security Breach</strong>.
            Representa una versión más moderna, colorida y futurista de Freddy.
            Su peluche es perfecto para quienes disfrutan de la etapa más nueva
            de la franquicia.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;