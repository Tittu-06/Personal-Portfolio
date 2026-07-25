import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface Avatar3DProps {
  isOutro?: boolean;
}

export const Avatar3D: React.FC<Avatar3DProps> = ({ isOutro = false }) => {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Group>(null);

  const [isHovered, setIsHovered] = useState(false);
  const blinkStateRef = useRef({ isBlinking: false, timer: 0 });

  useFrame((state, delta) => {
    const time = state.clock.elapsedTime;
    const { pointer } = state;

    if (groupRef.current) {
      // Idle Breathing
      groupRef.current.position.y = Math.sin(time * 2) * 0.04 - 0.5;

      // Weight shift
      groupRef.current.rotation.z = Math.sin(time * 0.8) * 0.02;
    }

    if (headRef.current) {
      // Head rotation follows mouse cursor
      const targetHeadX = -pointer.y * 0.35;
      const targetHeadY = pointer.x * 0.45;

      headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, targetHeadX, 0.08);
      headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, targetHeadY, 0.08);
    }

    // Eye Tracking & Blinking
    blinkStateRef.current.timer += delta;
    if (blinkStateRef.current.timer > 3.5 + Math.random() * 2) {
      blinkStateRef.current.isBlinking = true;
      blinkStateRef.current.timer = 0;
    }
    if (blinkStateRef.current.timer > 0.15) {
      blinkStateRef.current.isBlinking = false;
    }

    const eyeScaleY = blinkStateRef.current.isBlinking ? 0.05 : 1;
    if (leftEyeRef.current) leftEyeRef.current.scale.y = THREE.MathUtils.lerp(leftEyeRef.current.scale.y, eyeScaleY, 0.2);
    if (rightEyeRef.current) rightEyeRef.current.scale.y = THREE.MathUtils.lerp(rightEyeRef.current.scale.y, eyeScaleY, 0.2);

    // Wave animation when hovered or during Cinematic Outro
    if (rightArmRef.current) {
      if (isHovered || isOutro) {
        const waveAngle = Math.sin(time * 8) * 0.3 + 2.2;
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, waveAngle, 0.1);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0.2, 0.1);
      } else {
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, 0.2, 0.05);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0, 0.05);
      }
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0, -0.5, 0]}
      onPointerOver={() => setIsHovered(true)}
      onPointerOut={() => setIsHovered(false)}
    >
      {/* Head & Face Group */}
      <group ref={headRef} position={[0, 1.4, 0]}>
        {/* Head Mesh */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[0.55, 0.6, 0.55]} />
          <meshStandardMaterial color="#1E293B" roughness={0.3} metalness={0.8} />
        </mesh>

        {/* Futuristic Glowing Visor / Eyes */}
        <mesh ref={leftEyeRef} position={[-0.14, 0.06, 0.28]}>
          <planeGeometry args={[0.12, 0.06]} />
          <meshBasicMaterial color="#22D3EE" />
        </mesh>
        <mesh ref={rightEyeRef} position={[0.14, 0.06, 0.28]}>
          <planeGeometry args={[0.12, 0.06]} />
          <meshBasicMaterial color="#22D3EE" />
        </mesh>

        {/* Headset / Hair band glow */}
        <mesh position={[0, 0.31, 0]}>
          <boxGeometry args={[0.58, 0.04, 0.58]} />
          <meshStandardMaterial color="#2563EB" emissive="#2563EB" emissiveIntensity={0.5} />
        </mesh>
      </group>

      {/* Body / Torso */}
      <mesh position={[0, 0.45, 0]}>
        <boxGeometry args={[0.7, 0.9, 0.4]} />
        <meshStandardMaterial color="#0F172A" roughness={0.4} metalness={0.6} />
      </mesh>

      {/* Chest Glowing Loka Emblem */}
      <mesh position={[0, 0.6, 0.21]}>
        <circleGeometry args={[0.12, 32]} />
        <meshBasicMaterial color="#22D3EE" />
      </mesh>

      {/* Left Arm */}
      <group position={[-0.45, 0.7, 0]}>
        <mesh position={[0, -0.35, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.7]} />
          <meshStandardMaterial color="#1E293B" />
        </mesh>
      </group>

      {/* Right Arm (Waving Arm) */}
      <group ref={rightArmRef} position={[0.45, 0.7, 0]}>
        <mesh position={[0, -0.35, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.7]} />
          <meshStandardMaterial color="#1E293B" />
        </mesh>
        {/* Hand */}
        <mesh position={[0, -0.75, 0]}>
          <sphereGeometry args={[0.09, 16, 16]} />
          <meshBasicMaterial color="#22D3EE" />
        </mesh>
      </group>

      {/* Base / Legs */}
      <mesh position={[-0.18, -0.4, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.8]} />
        <meshStandardMaterial color="#0B1120" />
      </mesh>
      <mesh position={[0.18, -0.4, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.8]} />
        <meshStandardMaterial color="#0B1120" />
      </mesh>
    </group>
  );
};
