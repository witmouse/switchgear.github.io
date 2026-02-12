import React, { useRef, useEffect } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";

// LV component
export function LV({ isOpen, isSelected, ...props }) {
  const group = useRef();
  const { nodes, materials, animations } = useGLTF("/models/LV.glb");
  const { actions, names } = useAnimations(animations, group);

  //Door Animation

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
    <group ref={group} {...props} dispose={null} name="Group_LV">
      {/* 1. Main Body */}
      {[nodes.Group_LV_1, nodes.Group_LV_2, nodes.Group_LV_3, nodes.Group_LV_4, nodes.LV_ACB_Main].map(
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

      {/* 2. Doors */}
      {nodes.LV_Door1_Action && (
        <group
          name="LV_Door1_Action"
          position={nodes.LV_Door1_Action.position}
          rotation={nodes.LV_Door1_Action.rotation}
          scale={nodes.LV_Door1_Action.scale}
        >
          {nodes.LV_Door1_Action_1 && (
            <mesh geometry={nodes.LV_Door1_Action_1.geometry} material={nodes.LV_Door1_Action_1.material} />
          )}
          {nodes.LV_Door1_Action_2 && (
            <mesh geometry={nodes.LV_Door1_Action_2.geometry} material={nodes.LV_Door1_Action_2.material} />
          )}
          {nodes.LV_Lamp_G && <mesh geometry={nodes.LV_Lamp_G.geometry} material={nodes.LV_Lamp_G.material} />}
          {nodes.LV_Lamp_R && <mesh geometry={nodes.LV_Lamp_R.geometry} material={nodes.LV_Lamp_R.material} />}
        </group>
      )}

      {nodes.LV_Door2_Action && (
        <group
          name="LV_Door2_Action"
          position={nodes.LV_Door2_Action.position}
          rotation={nodes.LV_Door2_Action.rotation}
          scale={nodes.LV_Door2_Action.scale}
        >
          {nodes.LV_Door2_Action_1 && (
            <mesh geometry={nodes.LV_Door2_Action_1.geometry} material={nodes.LV_Door2_Action_1.material} />
          )}
          {nodes.LV_Door2_Action_2 && (
            <mesh geometry={nodes.LV_Door2_Action_2.geometry} material={nodes.LV_Door2_Action_2.material} />
          )}
        </group>
      )}

      {[nodes.LV_Door3_Action, nodes.LV_Door4_Action].map(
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

useGLTF.preload("/models/LV.glb");
