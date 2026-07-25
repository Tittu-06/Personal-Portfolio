import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface HolographicCardProps {
  position: [number, number, number];
  color: string;
  speed?: number;
}

export const HolographicCard3D: React.FC<HolographicCardProps> = ({
  position,
  color,
  speed = 1
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime * speed;
    if (meshRef.current) {
      meshRef.current.position.y = position[1] + Math.sin(time + position[0]) * 0.15;
      meshRef.current.rotation.y = Math.sin(time * 0.5) * 0.2;
      meshRef.current.rotation.x = Math.cos(time * 0.3) * 0.1;
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <boxGeometry args={[1.4, 0.9, 0.08]} />
      <meshPhysicalMaterial
        color={color}
        transparent
        opacity={0.35}
        roughness={0.1}
        transmission={0.8}
        thickness={0.5}
        clearcoat={1}
        clearcoatRoughness={0.1}
        emissive={color}
        emissiveIntensity={0.2}
      />
    </mesh>
  );
};
