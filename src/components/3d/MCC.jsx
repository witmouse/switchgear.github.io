import React, { useRef, useEffect, useMemo } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";

// 1. Lamp component
const Lamp = ({ node }) => {
  const material = useMemo(() => {
    if (!node.material) return new THREE.MeshStandardMaterial({ color: "white" });
    const mat = node.material.clone();

    // 발광설정
    let glowColor = "ffffff";
    if (node.name.includes("G")) glowColor = "#00ff00";
    else if (node.name.includes("R")) glowColor = "#ff0000";
    else if (node.name.includes("Y")) glowColor = "#ffff00";

    mat.emissive.set(glowColor);
    mat.emissiveIntensity = 3;
    mat.toneMapped = false;
    return mat;
  }, [node.name, node.material]);

  return (
    <mesh
      geometry={node.geometry}
      material={material}
      position={node.position}
      rotation={node.rotation}
      scale={node.scale}
    />
  );
};

// 2. MCC component
export function MCC({ isOpen, isSelected, ...props }) {
  const group = useRef();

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
                return lampNode ? <Lamp key={lampId} node={lampNode} /> : null;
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
        return node ? (
          <mesh
            key={id}
            geometry={node.geometry}
            material={node.material}
            position={node.position}
            rotation={node.rotation}
          />
        ) : null;
      })}
    </group>
  );
}

useGLTF.preload("/models/MCC..glb");
