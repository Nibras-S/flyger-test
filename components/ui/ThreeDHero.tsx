"use client";

import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Sphere, MeshDistortMaterial, OrbitControls, Stars } from "@react-three/drei";
import * as THREE from "three";

function AbstractGlobe() {
  const sphereRef = useRef<THREE.Mesh>(null);
  const ringsRef = useRef<THREE.Group>(null);

  // Slow rotation for the elements
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (sphereRef.current) {
      sphereRef.current.rotation.y = t * 0.1;
      sphereRef.current.rotation.x = Math.sin(t * 0.2) * 0.1;
    }
    if (ringsRef.current) {
      ringsRef.current.rotation.y = t * 0.05;
      ringsRef.current.rotation.x = t * 0.08;
      ringsRef.current.rotation.z = Math.sin(t * 0.1) * 0.1;
    }
  });

  return (
    <group>
      {/* Dynamic distorting sphere representing a modern globe/core */}
      <Sphere ref={sphereRef} args={[1.5, 64, 64]} scale={1.2}>
        <MeshDistortMaterial
          color="#0A1628" /* Dark navy core */
          attach="material"
          distort={0.4}
          speed={1.5}
          roughness={0.2}
          metalness={0.8}
          envMapIntensity={1}
        />
      </Sphere>

      {/* Orbiting rings to signify aviation paths/routes */}
      <group ref={ringsRef}>
        <mesh rotation-x={Math.PI / 2}>
          <torusGeometry args={[2.8, 0.015, 16, 100]} />
          <meshStandardMaterial color="#D4A853" metalness={1} roughness={0.2} opacity={0.6} transparent />
        </mesh>
        <mesh rotation-x={Math.PI / 3} rotation-y={Math.PI / 4}>
          <torusGeometry args={[3.2, 0.01, 16, 100]} />
          <meshStandardMaterial color="#ffffff" metalness={0.8} opacity={0.3} transparent />
        </mesh>
        <mesh rotation-x={-Math.PI / 4} rotation-y={Math.PI / 6}>
          <torusGeometry args={[2.5, 0.02, 16, 100]} />
          <meshStandardMaterial color="#D4A853" metalness={1} roughness={0.1} />
        </mesh>
      </group>
    </group>
  );
}

export default function ThreeDHero() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]} // Optimize for high DPI but limit to 2 for performance
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1.5} color="#D4A853" />
        <directionalLight position={[-10, -10, -5]} intensity={0.5} color="#1E90FF" />
        
        <AbstractGlobe />
        <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade speed={1} />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false}
          autoRotate={false}
          maxPolarAngle={Math.PI / 1.5}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
    </div>
  );
}
