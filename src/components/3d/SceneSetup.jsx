import React, { memo } from "react";
import { Environment, Grid } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

export const SceneSetup = memo(() => {
  return (
    <>
      <color attach="background" args={["#111827"]} />

      {/* 1. Light */}
      <ambientLight intensity={0.5} />
      <directionalLight position={[-5, 10, -5]} intensity={0.3} castShadow shadow-mapSize={[2048, 2048]} />

      {/* 2. Environment */}
      <Environment preset="warehouse" background={false} />

      {/* 3. Grid */}
      <Grid
        position={[0, 1, 0]}
        args={[20, 20]} //바닥사이즈
        cellColor="white"
        sectionColor="gray"
        fadeDistance={30}
      />
      {/* 4. Bloom */}
      <EffectComposer disableNormalPass>
        <Bloom luminanceThreshold={3} mimmapBlur intensity={3} />
      </EffectComposer>
    </>
  );
});
