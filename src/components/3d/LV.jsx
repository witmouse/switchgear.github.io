import React, { useEffect } from "react";
import { useGLTF } from "@react-three/drei";

export function LV(props) {
  const { scene, nodes } = useGLTF("/models/LV.glb");

  useEffect(() => {
    if (nodes) {
      console.group();
      console.log(nodes);
      console.log(Object.keys(nodes));
      console.groupEnd;
    }
  }, [nodes]);

  return (
    <group {...props} dispose={null} name="Group_LV">
      {nodes.Group_LV && (
        <group position={nodes.Group_LV.position} rotation={nodes.Group_LV.rotation} scale={nodes.Group_LV.scale}>
          {nodes.Group_LV_1 && <mesh geometry={nodes.Group_LV_1.geometry} material={nodes.Group_LV_1.material} />}
          {nodes.Group_LV_2 && <mesh geometry={nodes.Group_LV_2.geometry} material={nodes.Group_LV_2.material} />}
          {nodes.Group_LV_3 && <mesh geometry={nodes.Group_LV_3.geometry} material={nodes.Group_LV_3.material} />}
          {nodes.Group_LV_4 && <mesh geometry={nodes.Group_LV_4.geometry} material={nodes.Group_LV_4.material} />}
          {nodes.LV_ACB_Main && <mesh geometry={nodes.LV_ACB_Main.geometry} material={nodes.LV_ACB_Main.material} />}
        </group>
      )}
      {nodes.LV_Door1_Action && (
        <group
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
      {nodes.LV_Door3_Action && (
        <mesh
          geometry={nodes.LV_Door3_Action.geometry}
          material={nodes.LV_Door3_Action.material}
          position={nodes.LV_Door3_Action.position}
          rotation={nodes.LV_Door3_Action.rotation}
        />
      )}
      {nodes.LV_Door4_Action && (
        <mesh
          geometry={nodes.LV_Door4_Action.geometry}
          material={nodes.LV_Door4_Action.material}
          position={nodes.LV_Door4_Action.position}
          rotation={nodes.LV_Door4_Action.rotation}
        />
      )}
    </group>
  );
}

useGLTF.preload("/models/LV.glb");
