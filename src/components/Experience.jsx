// src/components/Experience.js
import { OrbitControls } from "@react-three/drei";

export const Experience = () => {
  return (
    <>
      {/* 마우스 컨트롤 */}
      <OrbitControls makeDefault />

      {/* 조명 설정 */}
      <directionalLight position={[1, 2, 3]} intensity={1.5} />
      <ambientLight intensity={0.5} />

      {/* 테스트용 보라색 박스 */}
      <mesh>
        <boxGeometry />
        <meshStandardMaterial color="mediumpurple" />
      </mesh>
    </>
  );
};
