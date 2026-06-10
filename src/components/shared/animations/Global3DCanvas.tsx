'use client';

import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Float, MeshTransmissionMaterial, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';
import { usePathname } from 'next/navigation';
import { m, useSpring } from 'framer-motion';

function AbstractShapes() {
  const pathname = usePathname();
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<any>(null);

  // We change colors or positions based on routes
  const isAuth = pathname?.includes('/auth');
  const isProperties = pathname?.includes('/properties');

  useFrame((state) => {
    if (groupRef.current) {
      // Gentle floating rotation
      groupRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.2) * 0.2;
      groupRef.current.rotation.y += 0.002;
    }
    
    if (materialRef.current) {
      // Slowly pulse chromatic aberration
      materialRef.current.chromaticAberration = 0.05 + Math.sin(state.clock.getElapsedTime() * 0.5) * 0.02;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Center Crystal */}
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.5}>
        <mesh position={[isAuth ? 3 : 0, isProperties ? -1 : 0, -2]}>
          <octahedronGeometry args={[isAuth ? 3 : 1.5, 0]} />
          <MeshTransmissionMaterial
            ref={materialRef}
            backside
            samples={4}
            thickness={2}
            chromaticAberration={0.05}
            anisotropy={0.1}
            distortion={0.2}
            distortionScale={0.1}
            temporalDistortion={0.1}
            clearcoat={1}
            attenuationDistance={1}
            attenuationColor="#ffffff"
            color={isAuth ? "#F6CE62" : "#0B6B5E"} // Gold for auth, Jade for others
          />
        </mesh>
      </Float>

      {/* Orbiting Gold Ring */}
      <Float speed={2} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[isAuth ? -2 : 1, isProperties ? 2 : 1, -1]} rotation={[Math.PI / 3, 0, 0]}>
          <torusGeometry args={[1.5, 0.02, 16, 100]} />
          <meshStandardMaterial color="#F6CE62" metalness={1} roughness={0.1} />
        </mesh>
      </Float>

      <ContactShadows position={[0, -3, 0]} opacity={0.4} scale={10} blur={2} far={4} />
    </group>
  );
}

export function Global3DCanvas() {
  const pathname = usePathname();
  
  // Don't render on the home page if it has its own Hero3D
  // Actually, we can just let it render behind everything, 
  // but if it clashes with Hero3D, we hide it.
  const isHome = pathname === '/';
  
  if (isHome) return null;

  return (
    <m.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5 }}
      className="fixed inset-0 z-[-1] pointer-events-none opacity-40 dark:opacity-20"
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 45 }} gl={{ antialias: true, alpha: true }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Suspense fallback={null}>
          <AbstractShapes />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </m.div>
  );
}
