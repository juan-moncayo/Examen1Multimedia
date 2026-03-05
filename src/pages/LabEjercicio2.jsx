import LabEscenaLampara from "../components/LabEscenaLampara";

const LabEjercicio2 = () => {
  return (
    <div>
      <div style={{ position: "relative", zIndex: 1, padding: "1rem" }}>
        <h3>Laboratorio – Ejercicio 2</h3>
        <p style={{ color: "#aaa" }}>
          Modelo 3D multi-malla cargado con React Three Fiber. Haz clic sobre
          cualquier parte de la lámpara para alternar la iluminación del escenario.
        </p>
      </div>

      <LabEscenaLampara />
    </div>
  );
};

export default LabEjercicio2;
