import React, { useRef, useEffect, use } from "react";
import { useGLTF, useAnimations } from "@react-three/drei";
import * as THREE from "three";

export function DP(props) {
  const group = useRef();
  const { scene, nodes } = useGLTF("/models/DP.glb");

  // useEffect(() => {
  //   if (nodes) {
  //     console.group();
  //     console.log(nodes);
  //     console.log(Object.keys(nodes));
  //     console.groupEnd;
  //   }
  // }, [nodes]);

  return (
    <group {...props} dispose={null} name="Group_DP">
      {nodes.Group_DP_1 && (
        <mesh
          geometry={nodes.Group_DP_1.geometry}
          material={nodes.Group_DP_1.material}
          position={nodes.Group_DP_1.position}
          rotation={nodes.Group_DP_1.rotation}
          scale={nodes.Group_DP_1.scale}
        ></mesh>
      )}
      {nodes.Group_DP_2 && (
        <mesh
          geometry={nodes.Group_DP_2.geometry}
          material={nodes.Group_DP_2.material}
          position={nodes.Group_DP_2.position}
          rotation={nodes.Group_DP_2.rotation}
          scale={nodes.Group_DP_2.scale}
        ></mesh>
      )}
      {nodes.DP_Body && (
        <mesh
          geometry={nodes.DP_Body.geometry}
          material={nodes.DP_Body.material}
          position={nodes.DP_Body.position}
          rotation={nodes.DP_Body.rotation}
          scale={nodes.DP_Body.scale}
        ></mesh>
      )}

      {nodes.DP_Door_Action && (
        <group
          name="DP_Door_Action"
          position={nodes.DP_Door_Action.position}
          rotation={nodes.DP_Door_Action.rotation}
          scale={nodes.DP_Door_Action.scale}
        >
          {nodes.DP_Door_Action_1 && (
            <mesh geometry={nodes.DP_Door_Action_1.geometry} material={nodes.DP_Door_Action_1.material}></mesh>
          )}
          {nodes.DP_Door_Action_2 && (
            <mesh geometry={nodes.DP_Door_Action_2.geometry} material={nodes.DP_Door_Action_2.material}></mesh>
          )}
        </group>
      )}
    </group>
  );
}

useGLTF.preload("/models/DP.glb");
