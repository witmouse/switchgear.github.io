import React, { useRef, useState } from "react";
import { TransformControls } from "@react-three/drei";
import { useLayoutStore } from "../../stores/useLayoutStore";
import { MCC } from "./MCC";
import * as THREE from "three";

const MODEL_COMPONENTS = {
  MCC: MCC,
  LV: MCC,
  HV: MCC,
  DP: MCC,
};

const COLLISION_THRESHOLD = 1.0;

export const MovableItem = ({ data, controlsRef }) => {
  const { selectedId, selectObject, updateTransform, transformMode, placedObjects } = useLayoutStore();
  const isSelected = selectedId === data.id;
  const Component = MODEL_COMPONENTS[data.type];
  const groupRef = useRef();

  const [startPos, setStartPos] = useState(new THREE.Vector3());

  // 충돌감지
  const checkCollision = (currentPos) => {
    return placedObjects.some((obj) => {
      if (obj.id === data.id) return false;

      const dx = Math.abs(obj.position[0] - currentPos.x);
      const dz = Math.abs(obj.position[2] - currentPos.z);

      return dx < COLLISION_THRESHOLD && dz < COLLISION_THRESHOLD;
    });
  };

  return (
    <>
      {/* 1. Handler */}
      {isSelected && (
        <TransformControls
          object={groupRef}
          mode={transformMode}
          showX={transformMode === "translate"}
          showZ={transformMode === "translate"}
          showY={transformMode === "rotate"}
          onDragStart={() => {
            if (controlsRef.current) controlsRef.current.enabled = false;
            if (groupRef.current) setStartPos(groupRef.current.position.clone());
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

              if (transformMode === "translate" && checkCollision(currentPos)) {
                groupRef.current.position.copy(startPos);
                alert("다른장비와 겹칠 수 없습니다.");
              } else {
                updateTransform(data.id, [currentPos.x, currentPos.y, currentPos.z], [0, currentRot.y, 0]);
              }
            }
          }}
        />
      )}

      {/* 2. 3D 모델그룹 */}
      <group
        ref={groupRef}
        position={data.position}
        rotation={data.rotation}
        onClick={(e) => {
          e.stopPropagation();
          selectObject(data.id);
        }}
      >
        {Component ? <Component /> : null}
      </group>
    </>
  );
};
