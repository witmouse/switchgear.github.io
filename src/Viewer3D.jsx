import { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stage, useGLTF } from '@react-three/drei'

// (1) 모델 전용 컴포넌트 만들기
function SwitchgearModel() {
  // public 폴더에 있는 파일 이름을 넣으세요
  const { scene } = useGLTF('/switchgear.glb') 
  
  // 모델을 화면에 그립니다
  return <primitive object={scene} scale={1.5} />
}

function Viewer3D() {
  return (
    <Canvas shadows camera={{ position: [5, 5, 5], fov: 50 }}>
      {/* 모델이 로딩되는 동안 보여줄 비상 화면 (Suspense) */}
      <Suspense fallback={null}>
        <Stage environment="city" intensity={0.5}>
          
          {/* (2) 기존 <mesh> 상자 대신 실제 모델 투입! */}
          <SwitchgearModel />

        </Stage>
      </Suspense>

      <OrbitControls makeDefault enableDamping />
    </Canvas>
  )
}

export default Viewer3D