import { useGLTF } from '@react-three/drei';
import skyScene from '../assets/3d/sky.glb?url';
import { useRef } from 'react';
import { Mesh } from 'three';
import { useFrame } from '@react-three/fiber';

const Sky = ({ isRotating }: { isRotating: boolean }) => {
  const sky = useGLTF(skyScene);
  const skyRef = useRef<Mesh>(null);

  useFrame((_, delta) => {
    if (isRotating) {
      if (skyRef.current) {
        skyRef.current.rotation.y += 0.15 * delta;
      }
    }
  });

  return (
    <mesh ref={skyRef}>
      <primitive object={sky.scene} />;
    </mesh>
  );
};

export default Sky;
