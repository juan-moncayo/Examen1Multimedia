import { useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { useGLTF, OrbitControls } from "@react-three/drei";

// Componente que carga el modelo de la lámpara
const Lampara = ({ onMeshClick }) => {
  const gltf = useGLTF("/models/lamp.glb");

  useEffect(() => {
    // Muestra en consola el nombre de cada malla del modelo
    const nombres = [];
    gltf.scene.traverse((child) => {
      if (child.isMesh) {
        nombres.push(child.name);
      }
    });
    console.log("Mallas encontradas en el modelo:", nombres);
  }, [gltf]);

  return (
    <primitive
      object={gltf.scene}
      // Al hacer clic en cualquier parte de la lámpara se detecta la malla
      onClick={(e) => {
        e.stopPropagation();
        onMeshClick(e.object.name);
      }}
    />
  );
};

const LabEscenaLampara = () => {
  const [luzEncendida, setLuzEncendida] = useState(false);

  const handleMeshClick = () => {
    setLuzEncendida((prev) => !prev);
  };

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh" }}>

      <Canvas
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
        camera={{ position: [0, 2, 5], fov: 50 }}
        shadows
      >
        {/* Luz ambiental tenue siempre activa */}
        <ambientLight intensity={luzEncendida ? 0.8 : 0.15} />

        {/* Luz direccional principal — se activa al encender */}
        <directionalLight
          position={[5, 8, 5]}
          intensity={luzEncendida ? 2 : 0}
          castShadow
        />

        {/* Luz puntual que simula la bombilla encendida */}
        <pointLight
          position={[0, 1.5, 0]}
          intensity={luzEncendida ? 3 : 0}
          color="#ffcc55"
          distance={8}
        />

        {/* Modelo de la lámpara */}
        <Lampara onMeshClick={handleMeshClick} />


        {/* Plano base */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color={luzEncendida ? "#2a2a2a" : "#111111"} />
        </mesh>

        <OrbitControls enableDamping dampingFactor={0.05} />
      </Canvas>
    </div>
  );
};

export default LabEscenaLampara;
