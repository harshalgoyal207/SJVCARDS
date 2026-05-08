"use client";

import React, { useRef, useMemo } from "react";
import { useFrame, useLoader } from "@react-three/fiber";
import * as THREE from "three";
import { Float, PerspectiveCamera, Environment } from "@react-three/drei";

interface Card3DProps {
  image: string;
  position?: [number, number, number];
  rotation?: [number, number, number];
}

function Card({ image, position = [0, 0, 0], rotation = [0, 0, 0] }: Card3DProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const texture = useLoader(THREE.TextureLoader, image);

  useFrame((state) => {
    const { x, y } = state.mouse;
    if (meshRef.current) {
      // Smooth lerp for rotation
      meshRef.current.rotation.y = THREE.MathUtils.lerp(meshRef.current.rotation.y, rotation[1] + x * 0.4, 0.1);
      meshRef.current.rotation.x = THREE.MathUtils.lerp(meshRef.current.rotation.x, rotation[0] - y * 0.4, 0.1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef} position={position} rotation={rotation}>
        <planeGeometry args={[2.5, 3.75]} />
        <meshStandardMaterial map={texture} transparent={true} side={THREE.DoubleSide} />
      </mesh>
    </Float>
  );
}

export default function CardScene({ cards }: { cards: string[] }) {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 10]} />
      <Environment preset="city" />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      
      {cards.map((img, i) => (
        <Card 
          key={i} 
          image={img} 
          // Move group to the extreme right (x=8.5) and push back (z=-5)
          position={[i * 1.2 + 8.5, 0.5, -i * 2 - 5]} 
          rotation={[0, -0.4, 0]}
        />
      ))}
    </>
  );
}

