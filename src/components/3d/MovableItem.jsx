import React, { useRef } from "react";
import { TransformControls } from "@react-three/drei";
import { useLayoutStore } from "../../stores/useLayoutStore";
import { Select } from "@react-three/postprocessing";
import { MCC } from "./MCC";
import { LV } from "./LV";
import { DP } from "./DP";
import { HV } from "./HV";

const MODEL_COMPONENTS = {
  MCC: MCC,
  LV: LV,
  HV: HV,
  DP: DP,
};

export const MovableItem = ({ data, controlsRef }) => {
  const { selectedId, selectObject, updateTransform, transformMode } = useLayoutStore();

  const isSelected = selectedId === data.id;
  const Component = MODEL_COMPONENTS[data.type];
  const groupRef = useRef();

  return (
    <>
      {/* 1. Gizmo */}
      {isSelected && (
        <TransformControls
          object={groupRef}
          mode={transformMode}
          showX={transformMode === "translate"}
          showZ={transformMode === "translate"}
          showY={transformMode === "rotate"}
          size={1.2}
          onDragStart={() => {
            if (controlsRef.current) {
              controlsRef.current.enabled = false;
            }
          }}
          onObjectChange={() => {
            if (transformMode === "translate" && groupRef.current) {
              groupRef.current.position.y = 0;
            }
          }}
          onDragEnd={() => {
            if (controlsRef.current) controlsRef.current.enabled = true;

            if (groupRef.current) {
              const currentPos = groupRef.current.position;
              const currentRot = groupRef.current.rotation;

              updateTransform(data.id, [currentPos.x, currentPos.y, currentPos.z], [0, currentRot.y, 0]);
            }
          }}
        />
      )}

      {/* 2. 3D model group */}
      <Select enabled={isSelected}>
        <group
          ref={groupRef}
          position={data.position}
          rotation={data.rotation}
          onDoubleClick={(e) => {
            e.stopPropagation();
            selectObject(data.id);
          }}
        >
          {Component ? <Component isOpen={data.isOpen} /> : null}
        </group>
      </Select>
    </>
  );
};
