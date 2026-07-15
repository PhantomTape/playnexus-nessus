import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function RadarSweep3D() {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.z = state.clock.elapsedTime * 0.5;
    }
  });
  
  return (
    <mesh ref={meshRef} position={[0, 0, 0]}>
      <planeGeometry args={[10, 10, 32, 32]} />
      <meshBasicMaterial 
        color="#00ff41" 
        transparent 
        opacity={0.1}
        side={THREE.DoubleSide}
        wireframe
      />
    </mesh>
  );
}

export const RadarBackground: React.FC = () => {
  const [blips, setBlips] = React.useState<Array<{ id: number; left: number; top: number; delay: number }>>([]);
  
  React.useEffect(() => {
    const newBlips: Array<{ id: number; left: number; top: number; delay: number }> = [];
    for (let i = 0; i < 10; i++) {
      newBlips.push({
        id: i,
        left: 20 + Math.random() * 60,
        top: 20 + Math.random() * 60,
        delay: Math.random() * 2
      });
    }
    setBlips(newBlips);
  }, []);
  
  return (
    <div className="radar-bg">
      <div className="radar-circle"></div>
      <div className="radar-circle"></div>
      <div className="radar-circle"></div>
      <div className="radar-circle"></div>
      <div className="radar-grid"></div>
      <div className="radar-sweep"></div>
      <div className="scan-lines"></div>
      <div className="radar-glitch"></div>
      
      {/* Target Blips */}
      {blips.map((blip) => (
        <div
          key={blip.id}
          className="target-blip"
          style={{
            left: `${blip.left}%`,
            top: `${blip.top}%`,
            animationDelay: `${blip.delay}s`
          }}
        />
      ))}
      
      <Canvas
        camera={{ position: [0, 0, 10], fov: 75 }}
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}
      >
        <ambientLight intensity={0.2} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color="#00ff41" />
        <RadarSweep3D />
      </Canvas>
    </div>
  );
};

