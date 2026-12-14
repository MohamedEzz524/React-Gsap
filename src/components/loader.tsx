import { Html } from '@react-three/drei';
const Loader = () => {
  return (
    <Html>
      <div className="flex h-full items-center justify-center">
        <div className="h-20 w-20 animate-spin rounded-full border-2 border-solid border-blue-500 border-t-transparent bg-white" />
      </div>
    </Html>
  );
};

export default Loader;
