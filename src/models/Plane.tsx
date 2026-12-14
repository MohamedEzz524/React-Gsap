import { useAnimations, useGLTF } from '@react-three/drei';
import { useEffect, useRef } from 'react';
import { Mesh } from 'three';
import planeScene from '../assets/3d/plane.glb?url';

interface PlaneProps extends React.ComponentPropsWithoutRef<'mesh'> {
  isRotating?: boolean;
  setIsRotating?: (value: boolean) => void;
}

const Plane = (props: PlaneProps) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { isRotating, setIsRotating, ...restProps } = props;
  const { scene, animations } = useGLTF(planeScene);
  const ref = useRef<Mesh>(null);
  const { actions } = useAnimations(animations, ref);

  useEffect(() => {
    if (isRotating) {
      actions['Take 001']?.play();
    } else {
      actions['Take 001']?.stop();
    }
  }, [isRotating, actions]);

  return (
    <mesh {...restProps} ref={ref}>
      <primitive object={scene} />
    </mesh>
  );
};

export default Plane;
