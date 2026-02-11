import React, { useEffect } from "react";
import { useGLTF } from "@react-three/drei";

export function HV(props) {
  const { scene, nodes } = useGLTF("/models/HV.glb");
  useEffect(() => {
    if (nodes) {
      console.group();
      console.log(nodes);
      console.log(Object.keys(nodes));
      console.groupEnd();
    }
  }, [nodes]);

  return (
    <group {...props} dispose={null} name="Group_HV">
      {nodes.Group_HV && (
        <group position={nodes.Group_HV.position} rotation={nodes.Group_HV.rotation} scale={nodes.Group_HV.scale}>
          {nodes.Group_HV_1 && <mesh geometry={nodes.Group_HV_1.geometry} material={nodes.Group_HV_1.material} />}
          {nodes.Group_HV_2 && <mesh geometry={nodes.Group_HV_2.geometry} material={nodes.Group_HV_2.material} />}
          {nodes.Group_HV_3 && <mesh geometry={nodes.Group_HV_3.geometry} material={nodes.Group_HV_3.material} />}
          {nodes.Group_HV_4 && <mesh geometry={nodes.Group_HV_4.geometry} material={nodes.Group_HV_4.material} />}
        </group>
      )}
      {nodes.HV_Door1_Action && (
        <group position={nodes.HV_Door1_Action.position} rotation={nodes.HV_Door1_Action.rotation}>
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
        <group position={nodes.HV_Door2_Action.position} rotation={nodes.HV_Door2_Action.rotation}>
          {nodes.HV_Door2_Action_1 && (
            <mesh geometry={nodes.HV_Door2_Action_1.geometry} material={nodes.HV_Door2_Action_1.material} />
          )}
          {nodes.HV_Door2_Action_2 && (
            <mesh geometry={nodes.HV_Door2_Action_2.geometry} material={nodes.HV_Door2_Action_2.material} />
          )}
        </group>
      )}
      {nodes.HV_Door3_Action && (
        <group position={nodes.HV_Door3_Action.position} rotation={nodes.HV_Door3_Action.rotation}>
          {nodes.HV_Door3_Action_1 && (
            <mesh geometry={nodes.HV_Door3_Action_1.geometry} material={nodes.HV_Door3_Action_1.material} />
          )}
          {nodes.HV_Door3_Action_2 && (
            <mesh geometry={nodes.HV_Door3_Action_2.geometry} material={nodes.HV_Door3_Action_2.material} />
          )}
        </group>
      )}
      {nodes.HV_Door4_Action && (
        <mesh
          geometry={nodes.HV_Door4_Action.geometry}
          material={nodes.HV_Door4_Action.material}
          position={nodes.HV_Door4_Action.position}
        />
      )}
      {nodes.HV_Door5_Action && (
        <mesh
          geometry={nodes.HV_Door5_Action.geometry}
          material={nodes.HV_Door5_Action.material}
          position={nodes.HV_Door5_Action.position}
        />
      )}
    </group>
  );
}

useGLTF.preload("/models/HV.glb");
