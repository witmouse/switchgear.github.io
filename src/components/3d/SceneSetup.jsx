import React, { memo } from "react";
import { Environment, Grid } from "@react-three/drei";
import { EffectComposer, Bloom, ToneMapping } from "@react-three/postprocessing";
import * as THREE from "three";

export const SceneSetup = memo(() => {
  return (
    <>
      <color attach="background" args={["#111827"]} />

      {/* 1. Light */}
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[-5, 8, -2]}
        intensity={0.3}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-bias={-0.0001}
      />

      {/* 2. Environment */}
      <Environment preset="warehouse" background={false} />

      {/* 3. Grid */}
      <Grid
        position={[0, -0.01, 0]}
        args={[20, 20]} //바닥사이즈
        cellColor="#4b5563"
        sectionColor="#6b7280"
        fadeDistance={25}
      />
      {/* 4. Bloom */}
      <EffectComposer disableNormalPass>
        <ToneMapping mode={THREE.AgxToneMapping} />
        <Bloom luminanceThreshold={3} mimmapBlur intensity={5} radius={0.4} />
      </EffectComposer>
    </>
  );
});
