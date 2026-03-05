import LabEscenaMusicBox from "../components/LabEscenaMusicBox";

const LabEjercicio3 = () => {
  return (
    <div>
      <div style={{ position: "relative", zIndex: 1, padding: "1rem" }}>
        <h3>Laboratorio – Ejercicio 3</h3>
        <p style={{ color: "#aaa" }}>
          Cubo con Map, Alpha Map y Emissive Map. Haz clic para generar notas
          musicales visuales con sonido.
        </p>
      </div>

      <LabEscenaMusicBox />
    </div>
  );
};

export default LabEjercicio3;
