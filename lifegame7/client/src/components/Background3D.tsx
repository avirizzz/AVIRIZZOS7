import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Sphere, Box, Ring } from "@react-three/drei";
import * as THREE from "three";

export default function Background3D() {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);
  const ringRefs = useRef<THREE.Mesh[]>([]);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += 0.001;
    }
    
    if (sphereRef.current) {
      sphereRef.current.rotation.x += 0.002;
      sphereRef.current.rotation.y += 0.001;
    }
    
    ringRefs.current.forEach((ring, index) => {
      if (ring) {
        ring.rotation.z += 0.01 * (index + 1);
        ring.rotation.x += 0.005 * (index + 1);
      }
    });
  });

  return (
    <group ref={groupRef}>
      {/* Ambient lighting */}
      <ambientLight intensity={0.1} />
      <directionalLight position={[10, 10, 5]} intensity={0.2} color="#440000" />
      
      {/* Central sphere */}
      <Sphere 
        ref={sphereRef}
        args={[2, 32, 32]} 
        position={[0, 0, -5]}
      >
        <meshStandardMaterial 
          color="#660000" 
          transparent 
          opacity={0.05}
          wireframe
        />
      </Sphere>
      
      {/* Floating boxes */}
      {[...Array(20)].map((_, index) => (
        <Box
          key={index}
          args={[0.2, 0.2, 0.2]}
          position={[
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20
          ]}
        >
        <meshStandardMaterial 
            color={`hsl(${0 + index * 5}, 70%, 20%)`}
            transparent 
            opacity={0.1}
          />
        </Box>
      ))}
      
      {/* Rings */}
      {[...Array(5)].map((_, index) => (
        <Ring
          key={index}
          ref={(el) => {
            if (el) ringRefs.current[index] = el;
          }}
          args={[3 + index * 2, 3.2 + index * 2, 32]}
          position={[0, 0, -10 - index * 2]}
        >
        <meshStandardMaterial 
            color={`hsl(${0 + index * 5}, 60%, 15%)`}
            transparent 
            opacity={0.05}
            side={THREE.DoubleSide}
          />
        </Ring>
      ))}
    </group>
  );
}
