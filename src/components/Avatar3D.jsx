import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Center, useGLTF } from "@react-three/drei";
import { motion } from "framer-motion";
import * as THREE from "three";

function Model({ status }) {
  const { scene } = useGLTF("/models/ayush.glb");
  const model = useMemo(() => scene.clone(true), [scene]);
  const groupRef = useRef();

  // Gentle idle movement of the complete model (not facial animation).
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const target = status === "speaking" ? 0.035 : 0.018;
    groupRef.current.rotation.y = THREE.MathUtils.damp(
      groupRef.current.rotation.y,
      Math.sin(state.clock.elapsedTime * 0.65) * target,
      3,
      delta
    );
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.012;
  });

  return (
    <group ref={groupRef}>
      <Center>
        <primitive object={model} />
      </Center>
    </group>
  );
}

function LoadingLabel() {
  return (
    <div className="absolute inset-0 flex items-center justify-center text-sm text-cyan-300">
      Loading 3D avatar…
    </div>
  );
}

export default function Avatar3D({ status = "listening" }) {
  const isSpeaking = status === "speaking";
  const isThinking = status === "thinking";

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#071426]">
      <Canvas
        camera={{ position: [0, 0, 3], fov: 35, near: 0.1, far: 100 }}
        dpr={[1, 1.5]}
        gl={{ antialias: true, alpha: false }}
      >
        <color attach="background" args={["#071426"]} />
        <ambientLight intensity={1.25} />
        <directionalLight position={[2, 3, 5]} intensity={2.1} />
        <directionalLight position={[-3, 1, -2]} intensity={0.65} />

        <Suspense fallback={null}>
          <Model status={status} />
        </Suspense>
      </Canvas>

      {isThinking && (
        <div className="absolute left-1/2 top-5 -translate-x-1/2 rounded-full border border-cyan-400/20 bg-black/40 px-4 py-2 text-xs text-cyan-300 backdrop-blur-xl">
          Thinking…
        </div>
      )}

      {isSpeaking && (
        <motion.div
          animate={{ opacity: [0.06, 0.16, 0.06] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 bg-cyan-400/10"
        />
      )}

      <div className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/25 px-3 py-1 text-[10px] text-white/50 backdrop-blur">
        {isSpeaking ? "VOICE PLAYING · MODEL IDLE" : "3D MODEL"}
      </div>
    </div>
  );
}

useGLTF.preload("/models/ayush.glb");
