import React, { useRef, useState, useMemo } from "react";
import { useGLTF, Wireframe } from "@react-three/drei";

//  서브컴포넌트_Lamp
const Lamp = ({ node }) => {
  const material = useMemo(() => {
    const mat = node.material.clone();
    let glowColor = "fffffff";
    if (node.name.includes("G")) glowColor = "#00FF00";
    else if (node.name.includes("R")) glowColor = "#ff0000";
    else if (node.name.includes("Y")) glowColor = "#ffFF00";

    mat.emissive.set(glowColor);
    mat.emissiveIntensity = 3;
    mat.toneMapped = false;

    return mat;
  }, [node.name, node.material]);

  return <mesh geometry={node.geometry} material={material} position={node.position} />;
};

//  서브컴포넌트_Door
const SingleDoor = ({ node, defaultRotationY, lamps, nodes }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <mesh
      geometry={node.geometry}
      material={node.material}
      position={node.position}
      rotation={[0, isOpen ? defaultRotationY : 0, 0]}
      onDoubleClick={(e) => {
        e.stopPropagation();
        setIsOpen(!isOpen);
      }}
    >
      {lamps && lamps.map((lampName) => nodes[lampName] && <Lamp key={lampName} node={nodes[lampName]} />)}
    </mesh>
  );
};

export function MCC(props) {
  const { nodes } = useGLTF("/models/MCC.glb");
  const group = useRef();

  // 1. Door
  const doorsConfig = [
    {
      id: "MCC_Door1_Action",
      rot: -Math.PI / 2,
      lamps: ["MCC_Lamp_G_01", "MCC_Lamp_R_01", "MCC_Lamp_Y_01"],
    },
    {
      id: "MCC_Door2_Action",
      rot: -Math.PI / 2,
      lamps: ["MCC_Lamp_G_02", "MCC_Lamp_R_02", "MCC_Lamp_Y_02"],
    },
    {
      id: "MCC_Door3_Action",
      rot: Math.PI / 2,
      lamps: [],
    },
    {
      id: "MCC_Door4_Action",
      rot: Math.PI / 2,
      lamps: [],
    },
  ];

  // 2. Busbars
  const busbars = ["MCC_Busbar_L1", "MCC_Busbar_L2", "MCC_Busbar_L3"];

  // 3. Handles
  const handles = ["MCC_Handle_01", "MCC_Handle_02"];

  return (
    <group ref={group} {...props} dispose={null} name="Group_MCC">
      {/* 1. MainBody */}
      {nodes.Group_MCC_1 && <mesh geometry={nodes.Group_MCC_1.geometry} material={nodes.Group_MCC_1.material} />}
      {/* 2. Doors */}
      {doorsConfig.map(
        (conf) =>
          nodes[conf.id] && (
            <SingleDoor
              key={conf.id}
              node={nodes[conf.id]}
              material={nodes[conf.id].material}
              defaultRotationY={conf.rot}
              lamps={conf.lamps}
              nodes={nodes}
            />
          ),
      )}
      {/* 3. Busbar */}
      {busbars.map(
        (id) =>
          nodes[id] && (
            <mesh key={id} geometry={nodes[id].geometry} material={nodes[id].material} position={nodes[id].position} />
          ),
      )}
      {/* 4. Handles */}
      {handles.map(
        (id) =>
          nodes[id] && (
            <mesh
              key={id}
              geometry={nodes[id].geometry}
              material={nodes[id].material}
              position={nodes[id].position}
              rotation={[Math.PI / -6, 0, 0]}
            />
          ),
      )}
    </group>
  );
}
useGLTF.preload("/models/MCC.glb");
