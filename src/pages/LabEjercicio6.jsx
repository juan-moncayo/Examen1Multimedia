import LabSalaInteractiva from "../components/LabSalaInteractiva";

const LabEjercicio6 = () => (
  <div>
    <div style={{ position: "relative", zIndex: 1, padding: "1rem" }}>
      <h3>Laboratorio – Ejercicio 6</h3>
      <p style={{ color: "#aaa" }}>
        Sala de estar interactiva basada en el modelo "Living Room" (poly.pizza).
        Haz clic sobre cada elemento para activar/desactivar su audio.
        Haz clic en la pantalla del TV para reproducir/pausar el vídeo.
      </p>
    </div>

    <LabSalaInteractiva />
  </div>
);

export default LabEjercicio6;
