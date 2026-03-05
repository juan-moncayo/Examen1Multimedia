import { useState, useRef } from "react";
import { Canvas, useFrame, useLoader } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { TextureLoader, DoubleSide } from "three";

// --------------------------------------------------
// Sprite de nota musical: sube y se desvanece
// --------------------------------------------------
const NotaMusical = ({ id, position, texturaUrl, onFin }) => {
  const ref = useRef();
  const inicio = useRef(Date.now());
  const textura = useLoader(TextureLoader, texturaUrl);
  const DURACION = 1.8; // segundos

  useFrame(() => {
    if (!ref.current) return;
    const t = (Date.now() - inicio.current) / 1000;
    ref.current.position.y = position[1] + t * 1.6;
    ref.current.position.x = position[0] + Math.sin(t * 3) * 0.15;
    ref.current.material.opacity = Math.max(0, 1 - t / DURACION);
    if (t >= DURACION) onFin(id);
  });

  return (
    <sprite ref={ref} position={[...position]} scale={[0.45, 0.45, 0.45]}>
      <spriteMaterial map={textura} transparent opacity={1} depthWrite={false} />
    </sprite>
  );
};

// --------------------------------------------------
// Cubo con las tres texturas + interacción clic
// --------------------------------------------------
const CubeMusical = ({ onClick }) => {
  const mapTex      = useLoader(TextureLoader, "/assets/texture1.jpg");
  const alphaTex    = useLoader(TextureLoader, "/assets/alpha.png");
  const emissiveTex = useLoader(TextureLoader, "/assets/texture2.jpg");
  const ref = useRef();

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.4;
  });

  return (
    <mesh
      ref={ref}
      onClick={(e) => { e.stopPropagation(); onClick(); }}
      castShadow
    >
      <boxGeometry args={[2.2, 2.2, 2.2]} />
      <meshStandardMaterial
        map={mapTex}
        alphaMap={alphaTex}
        transparent
        alphaTest={0.05}
        side={DoubleSide}
        emissiveMap={emissiveTex}
        emissive="#ffffff"
        emissiveIntensity={0.6}
      />
    </mesh>
  );
};

// --------------------------------------------------
// Escena completa
// --------------------------------------------------
const NOTAS_URLS = [
  "/assets/note1.png",
  "/assets/note2.png",
  "/assets/note3.png",
];

let _id = 0;

const LabEscenaMusicBox = () => {
  const [notas, setNotas] = useState([]);

  const handleClic = () => {
    // Sonido
    const audio = new Audio("/sounds/hit.mp3");
    audio.volume = 0.7;
    audio.play().catch(() => {});

    // Generar 5 notas en posiciones aleatorias alrededor del cubo
    const nuevas = Array.from({ length: 5 }, () => ({
      id: ++_id,
      position: [
        (Math.random() - 0.5) * 2.4,
        0.8 + Math.random() * 0.6,
        (Math.random() - 0.5) * 2.4,
      ],
      texturaUrl: NOTAS_URLS[Math.floor(Math.random() * NOTAS_URLS.length)],
    }));

    setNotas((prev) => [...prev, ...nuevas]);
  };

  const eliminarNota = (id) => {
    setNotas((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div style={{ position: "relative", width: "100%", height: "100vh" }}>
      <div
        style={{
          position: "absolute",
          top: "80px",
          left: "20px",
          zIndex: 10,
          background: "rgba(0,0,0,0.6)",
          padding: "10px 16px",
          borderRadius: "8px",
          color: "#ffcc44",
          fontSize: "13px",
          pointerEvents: "none",
        }}
      >
        🎵 Haz clic en el cubo para generar notas
      </div>

      <Canvas
        shadows
        style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
        camera={{ position: [0, 2, 6], fov: 50 }}
      >
        <ambientLight intensity={0.4} />
        <directionalLight position={[5, 8, 5]} intensity={1.2} castShadow />
        <pointLight position={[-3, 3, -3]} intensity={0.8} color="#aa88ff" />

        <CubeMusical onClick={handleClic} />

        {/* Notas musicales flotantes */}
        {notas.map((nota) => (
          <NotaMusical
            key={nota.id}
            id={nota.id}
            position={nota.position}
            texturaUrl={nota.texturaUrl}
            onFin={eliminarNota}
          />
        ))}

        {/* Plano base */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.5, 0]} receiveShadow>
          <planeGeometry args={[20, 20]} />
          <meshStandardMaterial color="#1a1a2e" />
        </mesh>

        <OrbitControls enableDamping dampingFactor={0.05} />
      </Canvas>
    </div>
  );
};

export default LabEscenaMusicBox;
