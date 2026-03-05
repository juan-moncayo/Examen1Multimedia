import LabHDRI from "../components/LabHDRI";

const LabEjercicio5 = () => (
  <div>
    <div style={{ position: "relative", zIndex: 1, padding: "1rem" }}>
      <h3>Laboratorio – Ejercicio 5</h3>
      <p style={{ color: "#aaa" }}>
        Mapa ambiental HDRI (venice_sunset_1k.hdr — Polyhaven). Una sola imagen de 360° con alto
        rango dinámico que proporciona iluminación y reflexiones realistas a
        toda la escena.
      </p>
    </div>

    <LabHDRI />
  </div>
);

export default LabEjercicio5;
