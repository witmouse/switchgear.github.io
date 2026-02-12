import React, { useRef, useEffect } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";
import { materialIOR } from "three/tsl";

// HV component
export function HV({ isOpen, isSelected, ...props }) {
  const group = useRef();
  // file Load
  const { nodes, materials, animations } = useGLTF("/models/HV.glb");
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
    <group ref={group} {...props} dispose={null} name="Group_HV">
      {/* 1. Main Body */}
      {[nodes.Group_HV_1, nodes.Group_HV_2, nodes.Group_HV_3, nodes.Group_HV_4].map(
        (node) =>
          node && (
            <mesh
              key={node.name}
              name={node.name}
              geometry={node.geometry}
              material={node.material}
              position={node.position}
              scale={node.scale}
            />
          ),
      )}

      {/* 2. Doors */}
      {nodes.HV_Door1_Action && (
        <group
          name="HV_Door1_Action"
          position={nodes.HV_Door1_Action.position}
          rotation={nodes.HV_Door1_Action.rotation}
          scale={nodes.HV_Door1_Action.scale}
        >
          {nodes.HV_Door1_Action_1 && (
            <mesh geometry={nodes.HV_Door1_Action_1.geometry} material={nodes.HV_Door1_Action_1.material} />
          )}
          {nodes.HV_Door1_Action_2 && (
            <mesh geometry={nodes.HV_Door1_Action_2.geometry} material={nodes.HV_Door1_Action_2.material} />
          )}
          {nodes.HV_Door1_Action_3 && (
            <mesh geometry={nodes.HV_Door1_Action_3.geometry} material={nodes.HV_Door1_Action_3.material} />
          )}
        </group>
      )}

      {nodes.HV_Door2_Action && (
        <group
          name="HV_Door2_Action"
          position={nodes.HV_Door2_Action.position}
          rotation={nodes.HV_Door2_Action.rotation}
          scale={nodes.HV_Door2_Action.scale}
        >
          {nodes.HV_Door2_Action_1 && (
            <mesh geometry={nodes.HV_Door2_Action_1.geometry} material={nodes.HV_Door2_Action_1.material} />
          )}
          {nodes.HV_Door2_Action_2 && (
            <mesh geometry={nodes.HV_Door2_Action_2.geometry} material={nodes.HV_Door2_Action_2.material} />
          )}
        </group>
      )}
      {nodes.HV_Door3_Action && (
        <group
          name="HV_Door3_Action"
          position={nodes.HV_Door3_Action.position}
          rotation={nodes.HV_Door3_Action.rotation}
          scale={nodes.HV_Door3_Action.scale}
        >
          {nodes.HV_Door3_Action_1 && (
            <mesh geometry={nodes.HV_Door3_Action_1.geometry} material={nodes.HV_Door3_Action_1.material} />
          )}
          {nodes.HV_Door3_Action_2 && (
            <mesh geometry={nodes.HV_Door3_Action_2.geometry} material={nodes.HV_Door3_Action_2.material} />
          )}
        </group>
      )}

      {[nodes.HV_Door4_Action, nodes.HV_Door5_Action].map(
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
    </group>
  );
}

useGLTF.preload("/models/HV.glb");
