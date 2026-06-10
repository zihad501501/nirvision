'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, MeshTransmissionMaterial, Float, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';

function AbstractLuxuryBuilding() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.1;
    }
  });

  return (
    <group ref={groupRef} position={[0, -2, 0]}>
      <Float speed={1.5} rotationIntensity={0.2} floatIntensity={1}>
        {/* Core Structure */}
        <mesh position={[0, 2, 0]}>
          <boxGeometry args={[1.5, 6, 1.5]} />
          <MeshTransmissionMaterial 
            backside
            samples={4}
            thickness={2}
            chromaticAberration={0.05}
            anisotropy={0.1}
            distortion={0.1}
            distortionScale={0.3}
            temporalDistortion={0.1}
            clearcoat={1}
            attenuationDistance={0.5}
            attenuationColor="#ffffff"
            color="#0B6B5E" // Jade tone
          />
        </mesh>

        {/* Gold Accent Ring 1 */}
        <mesh position={[0, 4, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.2, 0.05, 16, 100]} />
          <meshStandardMaterial color="#F6CE62" metalness={1} roughness={0.1} />
        </mesh>

        {/* Gold Accent Ring 2 */}
        <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.4, 0.02, 16, 100]} />
          <meshStandardMaterial color="#F6CE62" metalness={1} roughness={0.1} />
        </mesh>

        {/* Inner Core Light */}
        <mesh position={[0, 2, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 5, 32]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
      </Float>
    </group>
  );
}

export function Hero3D() {
  return (
    <div className="absolute inset-0 z-0 pointer-events-none sm:pointer-events-auto">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={2} color="#F6CE62" />
        
        <PresentationControls 
          global 
          rotation={[0.1, 0.1, 0]} 
          polar={[-0.2, 0.2]} 
          azimuth={[-0.5, 0.5]}
          config={{ mass: 2, tension: 400 }}
          snap={{ mass: 4, tension: 400 }}
        >
          <AbstractLuxuryBuilding />
        </PresentationControls>

        {/* Beautiful studio environment lighting reflecting off the glass */}
        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
