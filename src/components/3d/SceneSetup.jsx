import React, { memo } from "react";
import { Environment, Grid } from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";

export const SceneSetup = memo(() => {
  return (
    <>
      {/* 1. Light */}
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 10, 2]} intensity={0.8} castShadow shadow-mapSize={[2048, 2048]} />

      {/* 2. Environment */}
      <Environment preset="warehouse" background blur={0.6} />

      {/* 3. Grid */}
      <Grid
        position={[0, -0.01, 0]}
        args={[20, 20]} //바닥사이즈
        cellColor="white"
        sectionColor="gray"
        fadeDistance={30}
      />
      {/* 4. Bloom */}
      <EffectComposer disableNormalPass>
        <Bloom luminanceThreshold={2} mimmapBlur intensity={5} />
      </EffectComposer>
    </>
  );
});
