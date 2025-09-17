import { Canvas } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';

const LoadingSphere = () => {
  const sphereRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (sphereRef.current) {
      sphereRef.current.rotation.x += 0.02;
      sphereRef.current.rotation.y += 0.01;
      sphereRef.current.position.y = Math.sin(state.clock.elapsedTime * 2) * 0.3;
    }
  });

  return (
    <Sphere ref={sphereRef} args={[0.8]} position={[0, 0, 0]}>
      <meshStandardMaterial 
        color="#FFD700" 
        metalness={0.8} 
        roughness={0.2}
        transparent
        opacity={0.8}
      />
    </Sphere>
  );
};

const Loading = () => {
  return (
    <div className="loading-screen">
      <div className="loading-content">
        <div className="loading-3d">
          <Canvas camera={{ position: [0, 0, 3] }}>
            <ambientLight intensity={0.6} />
            <pointLight position={[10, 10, 10]} />
            <LoadingSphere />
          </Canvas>
        </div>
        
        <div className="loading-text">
          <h2>Yasser Osama</h2>
          <p>Loading Portfolio...</p>
          <div className="loading-bar">
            <div className="loading-progress"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .loading-screen {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: var(--color-background);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          animation: fadeOut 0.8s ease-out 2s forwards;
        }

        .loading-content {
          text-align: center;
          max-width: 400px;
        }

        .loading-3d {
          height: 200px;
          margin-bottom: var(--space-lg);
        }

        .loading-text h2 {
          background: var(--gradient-gold);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          margin-bottom: var(--space-sm);
          animation: pulse 2s ease-in-out infinite;
        }

        .loading-text p {
          color: var(--color-text-secondary);
          margin-bottom: var(--space-lg);
        }

        .loading-bar {
          width: 100%;
          height: 4px;
          background: rgba(255, 215, 0, 0.2);
          border-radius: 2px;
          overflow: hidden;
        }

        .loading-progress {
          height: 100%;
          background: var(--gradient-gold);
          border-radius: 2px;
          animation: loadProgress 2s ease-out forwards;
        }

        @keyframes fadeOut {
          to {
            opacity: 0;
            visibility: hidden;
          }
        }

        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }

        @keyframes loadProgress {
          from { width: 0; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default Loading;