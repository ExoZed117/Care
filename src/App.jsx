import React from 'react';
import './App.css'; // Asegúrate de que este archivo existe y tiene el código CSS de abajo

function App() {
  // Estos arrays generan automáticamente la cantidad exacta de pétalos para cada capa.
  const outerPetals = Array.from({ length: 7 });  // Capa exterior (pétalos grandes y abiertos)
  const middlePetals = Array.from({ length: 6 }); // Capa media
  const innerPetals = Array.from({ length: 5 });  // Capa interior
  const corePetals = Array.from({ length: 4 });   // Capa del capullo central (más pequeña)

  return (
    <div className="card-container">
      <div className="love-card">
        
        {/* --- PÉTALOS ESPARCIDOS POR EL FONDO (6 pétalos, pura decoración CSS) --- */}
        <div className="scattered-petal p1"></div>
        <div className="scattered-petal p2"></div>
        <div className="scattered-petal p3"></div>
        <div className="scattered-petal p4"></div>
        <div className="scattered-petal p5"></div>
        <div className="scattered-petal p6"></div>

        {/* --- LA ROSA PRINCIPAL (Fluye naturalmente, sin superponerse) --- */}
        <div className="css-rose">
          
          {/* Capa Exterior */}
          <div className="layer outer-layer">
            {outerPetals.map((_, i) => (
              <div key={`out-${i}`} className="rose-petal" style={{ transform: `rotate(${i * 51}deg) translateY(-40px)` }}></div>
            ))}
          </div>
          
          {/* Capa Media */}
          <div className="layer middle-layer">
            {middlePetals.map((_, i) => (
              <div key={`mid-${i}`} className="rose-petal" style={{ transform: `rotate(${i * 60 + 15}deg) translateY(-25px)` }}></div>
            ))}
          </div>
          
          {/* Capa Interior */}
          <div className="layer inner-layer">
            {innerPetals.map((_, i) => (
              <div key={`in-${i}`} className="rose-petal" style={{ transform: `rotate(${i * 72 + 30}deg) translateY(-15px)` }}></div>
            ))}
          </div>
          
          {/* Capa del Capullo Central */}
          <div className="layer core-layer">
            {corePetals.map((_, i) => (
              <div key={`core-${i}`} className="rose-petal" style={{ transform: `rotate(${i * 90 + 45}deg) translateY(-5px)` }}></div>
            ))}
          </div>
          
          {/* El Centro de la Rosa Perfeccionado */}
          {/* Su estilo CSS ahora garantiza que esté perfectamente alineado */}
          <div className="rose-center"></div>
        </div>

        {/* --- TEXTOS ELEGANTES --- */}
        <div className="text-section">
          <h1 className="title">
            Para la novia más perfecta <span className="heart">❤️</span>
          </h1>
          <p className="subtitle">Una flor eterna que representa mi amor por ti.</p>
        </div>

      </div>
    </div>
  );
}

export default App;