import { Suspense, useRef, useEffect } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
import * as THREE from "three";

// Sonidos para los demás objetos del modelo (se asignan en rotación)
const SOUND_FILES = [
  "/assets/ambiente.mp3",
  "/sounds/vortice.mp3",
  "/sounds/wolf-howl.mp3",
  "/sounds/robot-moving.mp3",
];

// --------------------------------------------------
// Modelo Living Room
// --------------------------------------------------
const LivingRoomModel = ({ videoRef, videoTexRef }) => {
  const { scene } = useGLTF("/assets/living_room.glb");

  const elementAudios = useRef({});
  const boxUuid       = useRef(null);  // uuid de la malla "Box"
  const boxMatRef     = useRef(null);  // material de "Box" para asignarle el video
  let soundIndex = 0;

  useEffect(() => {
    if (!scene) return;

    scene.traverse((child) => {
      if (!child.isMesh) return;

      if (child.name === "Box") {
        // Esta es la pantalla del TV — le ponemos la VideoTexture
        child.material = new THREE.MeshBasicMaterial({ toneMapped: false });
        boxMatRef.current = child.material;
        boxUuid.current   = child.uuid;
        console.log("📺 Box encontrada, uuid:", child.uuid);
      } else {
        // Resto de objetos → audio mp3 propio
        const audio = new Audio(SOUND_FILES[soundIndex % SOUND_FILES.length]);
        audio.loop = true;
        soundIndex++;
        elementAudios.current[child.uuid] = { audio, playing: false };
      }
    });

    return () => {
      Object.values(elementAudios.current).forEach(({ audio }) => audio.pause());
    };
  }, [scene]);

  // Asignar y actualizar la textura del video en la malla Box cada frame
  useFrame(() => {
    const mat = boxMatRef.current;
    const tex = videoTexRef.current;
    if (!mat || !tex) return;
    if (mat.map !== tex) {
      mat.map = tex;
      mat.needsUpdate = true;
    }
    tex.needsUpdate = true;
  });

  const handleClick = (e) => {
    e.stopPropagation();
    const obj = e.object;
    if (!obj) return;

    if (obj.uuid === boxUuid.current) {
      // Clic en Box → play/pause video CON sonido
      const v = videoRef.current;
      v.muted = false;
      if (v.paused) {
        v.play().catch(() => {});
      } else {
        v.pause();
      }
      return;
    }

    // Cualquier otro elemento → toggle su audio mp3
    const entry = elementAudios.current[obj.uuid];
    if (!entry) return;

    if (entry.playing) {
      entry.audio.pause();
      entry.playing = false;
    } else {
      entry.audio.play().catch(() => {});
      entry.playing = true;
    }
  };

  return (
    <primitive
      object={scene}
      scale={1}
      position={[0, 0, 0]}
      onPointerDown={handleClick}
    />
  );
};

// --------------------------------------------------
// Escena completa
// --------------------------------------------------
const EscenaSala = () => {
  const videoRef    = useRef(document.createElement("video"));
  const videoTexRef = useRef(null);

  useEffect(() => {
    const v = videoRef.current;
    v.src         = "/assets/Video6.mp4";
    v.crossOrigin = "anonymous";
    v.loop        = true;
    v.muted       = false;
    v.playsInline = true;

    const tex = new THREE.VideoTexture(v);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    videoTexRef.current = tex;

    return () => {
      v.pause();
      tex.dispose();
    };
  }, []);

  return (
    <>
      <ambientLight intensity={0.6} />
      <directionalLight position={[4, 6, 2]} intensity={1} castShadow />

      <LivingRoomModel videoRef={videoRef} videoTexRef={videoTexRef} />

      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        minDistance={1}
        maxDistance={15}
        maxPolarAngle={Math.PI / 2}
        target={[0, 1, 0]}
      />
    </>
  );
};

// --------------------------------------------------
// Export
// --------------------------------------------------
const LabSalaInteractiva = () => (
  <div style={{ width: "100%", height: "100vh" }}>
    <Canvas shadows camera={{ position: [0, 3, 7], fov: 55 }}>
      <Suspense fallback={null}>
        <EscenaSala />
      </Suspense>
    </Canvas>
  </div>
);

useGLTF.preload("/assets/living_room.glb");

export default LabSalaInteractiva;
