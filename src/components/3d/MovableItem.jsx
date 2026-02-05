import React, { useRef, useEffect } from "react";
import { TransformControls } from "@react-three/drei";
import { useLayoutStore } from "../../stores/useLayoutStore";
import { MCC } from "./MCC";

const ModelComponents = {
  MCC: MCC,
  // LV: LV,
  // HV: HV,
  // DP: DP,
};

export const MovableItem = ({ data, orbitRef }) => {
  const { selectedID, selectedObject, updatePosition } = useLayoutStore();
  const isSelected = selectedID === data.id;
  const Component = ModelComponents[data.type];
  const groupRef = useRef();

  return (
    <>
      {/* 1. Handler */}
      {isSelected && (
        <TransformControls
          object={groupRef}
          mode="translate"
          onDragStart={() => {
            if (orbitRef.current) orbitRef.current.enabled = false;
          }}
          onDragEnd={() => {
            if (orbitRef.current) orbitRef.current.enabled = true;
            updatePosition(data.id, groupRef.current.position.toArray());
          }}
        />
      )}
      ;{/* 2. 3D 모델그룹 */}
      <group
        ref={groupRef}
        position={data.position}
        onClick={(e) => {
          e.stopPropagation();
          selectedObject(data.id);
        }}
      >
        {Component ? <Component /> : null}
      </group>
    </>
  );
};
