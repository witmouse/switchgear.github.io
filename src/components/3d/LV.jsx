import React, { useRef, useState } from "react";
import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { useStore } from "../../useStore";

export function LV(props) {
  const { nodes, materials } = useGLTF("/models/LV.glb");
  const group = useRef();

  console.log("nodes", nodes);
  console.log("material", materials);

  const Group_LV_1 = "Group_LV_1";
  const LV_ACB_Main = "LV_ACB_Main";
  //Action_Door
  const LV_Door1_Action = "LV_Door1_Action";
  const LV_Door2_Action = "LV_Door2_Action";
  const LV_Door3_Action = "LV_Door3_Action";
  const LV_Door4_Action = "LV_Door4_Action";

  return (
    <group ref={group} {...props} dispose={null} name="Group_LV">
      {/* 1. Main */}
      {nodes.Group_LV_1 && <mesh geometry={nodes.Group_LV_1.geometry} material={nodes[Group_LV_1].material}></mesh>}
      {/* 2. Action_Door */}

      {/* 3. ACB */}
      {nodes.LV_ACB_Main && (
        <mesh
          geometry={nodes.LV_ACB_Main.geometry}
          material={nodes[LV_ACB_Main].material}
          position={nodes[LV_ACB_Main].position}
        ></mesh>
      )}
    </group>
  );
}

useGLTF.preload("/models/LV.glb");
