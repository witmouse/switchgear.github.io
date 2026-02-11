// Scenario : Humidity > 70% -> Wet Surface & Fog Effect

import React, { useRef, useEffect } from "react";
import { useGLTF, useAnimations, Cloud } from "@react-three/drei";
import { useStore } from "../../useStore";
import * as THREE from "three";

export function DP({ isOpen, isSelected, ...props }) {
  const group = useRef();
  const { nodes, materials, animations } = useGLTF("/models/DP.glb");
  const { actions, names } = useAnimations(animations, group);

  // Door Animation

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
    <group ref={group} {...props} dispose={null} name="Group_DP">
      {/* 1. Main Body */}

      {[nodes.Group_DP_1, nodes.Group_DP_2, nodes.DP_Body].map(
        (node) =>
          node && (
            <mesh
              key={node.name}
              name={node.name}
              geometry={node.geometry}
              material={node.material}
              position={node.position}
              rotation={node.rotation}
              scale={node.scale}
            />
          ),
      )}

      {nodes.DP_Door_Action && (
        <group
          name="DP_Door_Action"
          position={nodes.DP_Door_Action.position}
          rotation={nodes.DP_Door_Action.rotation}
          scale={nodes.DP_Door_Action.scale}
        >
          {nodes.DP_Door_Action_1 && (
            <mesh geometry={nodes.DP_Door_Action_1.geometry} material={nodes.DP_Door_Action_1.material} />
          )}
          {nodes.DP_Door_Action_2 && (
            <mesh geometry={nodes.DP_Door_Action_2.geometry} material={nodes.DP_Door_Action_2.material} />
          )}
        </group>
      )}
    </group>
  );
}

useGLTF.preload("/models/DP.glb");
