import React, { useRef, useEffect, useMemo, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";
import { useStore } from "../../useStore";

// 1. Lamp component
const Lamp = ({ node, isTrip, blink }) => {
  // Lamp 판별
  const isRed = node.name.includes("R"); //운전(Run)
  const isYellow = node.name.includes("Y"); //고장(Fault)
  const isGreen = node.name.includes("G"); //정지(Stop)

  let targetColor = "#333333";
  let intensity = 0;

  if (isRed) {
    targetColor = "#ff0000";
    intensity = !isTrip ? 5 : 0;
  } else if (isYellow) {
    targetColor = "#ffff00";
    intensity = isTrip && blink ? 5 : 0;
  } else if (isGreen) {
    targetColor = "#00ff00";
    intensity = 0.5;
  }

  return (
    <mesh
      geometry={node.geometry}
      // material={node.material}
      position={node.position}
      rotation={node.rotation}
      scale={node.scale}
    >
      <meshStandardMaterial
        color={targetColor}
        emissive={targetColor}
        emissiveIntensity={intensity}
        toneMapped={false}
        roughness={0.2}
        metalness={0.5}
      />
    </mesh>
  );
};

// 2. MCC component
export function MCC({ isOpen, isSelected, ...props }) {
  const group = useRef();

  const unitData = useStore((state) => state.units.find((u) => u.id === "MCC"));

  const isTrip = unitData?.status === "Trip";
  const currentAmp = unitData?.current_amp || 0;

  const [blink, setBlink] = useState(false);

  useFrame((state) => {
    if (isTrip) {
      const time = state.clock.getElapsedTime();
      setBlink(Math.floor(time * 2) % 2 === 0);
    } else {
      setBlink(false);
    }
  });

  // file Load
  const { nodes, materials, animations } = useGLTF("/models/MCC.glb");

  // animation hook
  const { actions, names } = useAnimations(animations, group);

  // door
  const doorsConfig = [
    { id: "MCC_Door1_Action", lamps: ["MCC_Lamp_G_01", "MCC_Lamp_R_01", "MCC_Lamp_Y_01"] },
    { id: "MCC_Door2_Action", lamps: ["MCC_Lamp_G_02", "MCC_Lamp_R_02", "MCC_Lamp_Y_02"] },
    { id: "MCC_Door3_Action", lamps: [] },
    { id: "MCC_Door4_Action", lamps: [] },
  ];
  // busbar, handles
  const busbarsId = ["MCC_Busbar_L1", "MCC_Busbar_L2", "MCC_Busbar_L3"];
  const handlesId = ["MCC_Handle_01", "MCC_Handle_02"];

  // Animation control

  useEffect(() => {
    if (!actions || !names) return;

    names.forEach((actionName) => {
      const clipAction = actions[actionName];
      if (!clipAction) return;

      if (isOpen) {
        clipAction.reset().fadeIn(0.5).play();
        clipAction.clampWhenFinished = true;
        clipAction.loop = THREE.LoopOnce;
        clipAction.timeScale = 1;
      } else {
        if (clipAction.isRunning() || clipAction.time > 0) {
          clipAction.paused = false;
          clipAction.timeScale = -1;
          clipAction.loop = THREE.LoopOnce;
          clipAction.clampWhenFinished = true;
          clipAction.play();
        } else {
          clipAction.stop();
        }
      }
    });
  }, [isOpen, actions, names]);
  console.log(`[MCC 상태] Trip: ${isTrip}, Blink: ${blink}`);

  return (
    <group ref={group} {...props} dispose={null} name="Group_MCC">
      {/* 1. Main Body */}
      {nodes.Group_MCC_1 && <mesh geometry={nodes.Group_MCC_1.geometry} material={nodes.Group_MCC_1.material}></mesh>}

      {/* 2. Doors */}
      {doorsConfig.map(({ id, lamps }) => {
        const node = nodes[id];
        if (!node) return null;

        return (
          <group key={id} name={id} position={node.position} rotation={node.rotation}>
            <mesh geometry={node.geometry} material={node.material}>
              {lamps.map((lampId) => {
                const lampNode = nodes[lampId];
                return lampNode ? <Lamp key={lampId} node={lampNode} isTrip={isTrip} blink={blink} /> : null;
              })}
            </mesh>
          </group>
        );
      })}

      {/* 3. Busbars */}
      {busbarsId.map((id) => {
        const node = nodes[id];
        return node ? (
          <mesh key={id} geometry={node.geometry} material={node.material} position={node.position} />
        ) : null;
      })}

      {/* 4. Handles (통합 렌더링) */}
      {handlesId.map((id) => {
        const node = nodes[id];
        const isHandle = id.includes("Handle");
        const targetRotation = isHandle && isTrip ? [Math.PI / [4, 0, 0]] : node.rotation;

        return node ? (
          <mesh
            key={id}
            geometry={node.geometry}
            material={node.material}
            position={node.position}
            rotation={targetRotation}
          />
        ) : null;
      })}
    </group>
  );
}

useGLTF.preload("/models/MCC.glb");
