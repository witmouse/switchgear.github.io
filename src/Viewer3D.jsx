import React, { useRef, useState, useEffect } from "react";
import { TransformControls, CameraControls } from "@react-three/drei";
import * as THREE from "three";
import { useLayoutStore } from "./stores/useLayoutStore";
import { Canvas } from "@react-three/fiber";

import { SceneSetup } from "./components/3d/SceneSetup";
import { MCC } from "./components/3d/MCC";

// import { HV } from "./components/3d/HV";
// import { LV } from "./components/3d/LV";
// import { DP } from "./components/3d/DP";

const MODEL_COMPONENTS = {
  MCC: MCC,
  LV: MCC,
  HV: MCC,
  DP: MCC,
};

// >> SceneInteractions <<
const SceneInteractions = () => {
  const cameraControlsRef = useRef();
  const transformRef = useRef();

  const { placedObjects, selectObject, selectedId, updatePosition } = useLayoutStore();
  const [targetObj, setTargetObj] = useState(null);

  useEffect(() => {
    if (!selectedId) setTargetObj(null);
  }, [selectedId]);

  useEffect(() => {
    if (cameraControlsRef.current) {
      cameraControlsRef.current.setLookAt(0, 1.5, 6, 0, 1.5, 0, false);
    }
  }, []);

  return (
    <>
      {/* A. 모델배치 */}
      {placedObjects.map((obj) => {
        const Component = MODEL_COMPONENTS[obj.type];
        if (!Component) return null;

        return (
          <group
            key={obj.id}
            position={obj.position}
            rotation={obj.rotation}
            onClick={(e) => {
              e.stopPropagation();
              selectObject(obj.id);
              setTargetObj(e.currentTarget);
            }}
          >
            <Component />
          </group>
        );
      })}

      {/* B. 이동컨트롤 */}
      {selectedId && targetObj && (
        <TransformControls
          object={targetObj}
          mode="translate"
          ref={transformRef}
          onDragStart={() => {
            if (cameraControlsRef.current) cameraControlsRef.current.enabled = false;
          }}
          onDragEnd={() => {
            if (cameraControlsRef.current) cameraControlsRef.current.enabled = true;
            updatePosition(selectedId, targetObj.position.toArray());
          }}
        />
      )}

      {/* C. 카메라컨트롤 */}
      <CameraControls
        makeDefault
        ref={cameraControlsRef}
        dollyToCursor={true}
        minDistance={2}
        maxDistance={15}
        minPolarAngle={0}
        maxPolarAngle={Math.PI / 2}
      />
    </>
  );
};

// >> InfoPanel UI <<
const InfoPanel = ({ data, onClose }) => {
  if (!data) return null;
  const { info, id, type } = data;

  return (
    <div className="absolute top-0 right-0 w-80 h-full bg-gray-800/95 backdrop-blur-md p-6 shadow-2xl border-l border-gray-700 animate-slide-in-right z-10">
      <button
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        className="absolute top-4 right-4 text-gray-400 hover:text-white text-xl"
      >
        X
      </button>
      <h2 className="text-2xl font-bold text-white mb-1">{info.name}</h2>
      <p className="text-sm text-gray-400 mb-8">ID: {id}</p>

      <div className="space-y-5">
        <InfoRow label="type" value={type} valueClass="text-green-400 font-mono" />
        <InfoRow label="Voltage" value={info.voltage} />
        <InfoRow
          label="Status"
          value={info.status}
          valueClass={`px-2 py-1 rounded text-xs font-bold ${
            info.status === "Running"
              ? "bg-green-900 text-green-300"
              : info.status === "Warning"
                ? "bg-yellow-900 text-yellow-300"
                : "bg-red-900 text-red-300"
          }`}
        />
      </div>
      <div></div>
    </div>
  );
};
const InfoRow = ({ label, value, valueClass = "font-semibold" }) => (
  <div className="flex justify-between items-center border-b border-gray-600 pb-2">
    <span className="text-gray-400">{label}</span>
    <span className={valueClass}>{value}</span>
  </div>
);

// >> 3D Viewer <<

export default function Viewer3D() {
  const { selectObject, getSelectedData } = useLayoutStore();
  const selectedData = getSelectedData();

  return (
    <div className="relative w-full h-full bg-gray-900 text-white overflow-hidden">
      <Canvas camera={{ position: [0, 0.5, 5], fov: 35 }} shadows onPointerMissed={() => selectObject(null)}>
        <SceneSetup />

        <SceneInteractions />
      </Canvas>

      <InfoPanel data={selectedData} onClose={() => selectObject(null)} />
    </div>
  );
}
