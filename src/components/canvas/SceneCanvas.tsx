import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { ParticleField } from './ParticleField';

interface SceneCanvasProps {
  isOutro?: boolean;
}

export const SceneCanvas: React.FC<SceneCanvasProps> = ({ isOutro = false }) => {
  const [webglSupported, setWebglSupported] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect mobile to skip WebGL entirely for performance
    const mq = window.matchMedia('(max-width: 768px)');
    setIsMobile(mq.matches);

    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }
  }, []);

  // On mobile OR no WebGL: simple CSS background — no 3D overhead
  if (!webglSupported || isMobile) {
    return (
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#070B14] via-[#0F172A] to-[#070B14]" />
        <div className="absolute inset-0 opacity-[0.07] bg-[radial-gradient(#22D3EE_1px,transparent_1px)] [background-size:32px_32px]" />
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#2563EB]/10 rounded-full blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#22D3EE]/10 rounded-full blur-[100px] animate-pulse" style={{ animationDelay: '1.5s' }} />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{
          antialias: false,   // Disable antialiasing for performance
          alpha: true,
          powerPreference: 'default',
          stencil: false,
          depth: false,
        }}
        dpr={[1, 1.5]}       // Cap pixel ratio for performance
        frameloop="demand"   // Only render when needed
        performance={{ min: 0.5 }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={0.8} color="#22D3EE" />
        <pointLight position={[-5, -5, -5]} intensity={0.5} color="#2563EB" />

        <Suspense fallback={null}>
          <ParticleField count={200} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default SceneCanvas;
