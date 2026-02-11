import React, { useRef, useEffect } from "react";
import { CameraControls } from "@react-three/drei";
import { useLayoutStore } from "./stores/useLayoutStore";
import { Canvas } from "@react-three/fiber";

import { SceneSetup } from "./components/3d/SceneSetup";
import { MovableItem } from "./components/3d/MovableItem";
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
  const { placedObjects } = useLayoutStore();

  useEffect(() => {
    if (cameraControlsRef.current) {
      cameraControlsRef.current.setLookAt(0, 1.5, 6, 0, 1.5, 0, false);
    }
  }, []);

  return (
    <>
      {/* A. 모델배치 */}
      {placedObjects.map((obj) => (
        <MovableItem key={obj.id} data={obj} controlsRef={cameraControlsRef} />
      ))}

      {/* B. 카메라컨트롤 */}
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
  const { transformMode, setTransformMode, setDoorState } = useLayoutStore();

  if (!data) return null;
  const { info, id, type, isOpen } = data;

  return (
    <div className="absolute top-[90px] left-6 w-72 bg-gray-800/95 backdrop-blur-md p-6 shadow-2xl border-l border-gray-700 animate-slide-in-right z-10">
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

      <div className="flex gap-2 mb-6 p-1 bg-gray-900 rounded-lg">
        <button
          onClick={() => setTransformMode("translate")}
          className={`flex-1 py-2 text-xs font-bold rounded-md transition-colors ${transformMode === "translate" ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"}`}
        >
          이동 (Move)
        </button>
        <button
          onClick={() => setTransformMode("rotate")}
          className={`flex-1 py-2 text-xs font-bold rounded-md transition-colors ${transformMode === "rotate" ? "bg-blue-600 text-white" : "text-gray-400 hover:text-white"}`}
        >
          회전 (Rotate)
        </button>
      </div>
      <div className="mb-5 p-1 bg-black/40 rounded-lg border border-gray-700/50">
        <button
          onClick={() => setDoorState(id, !isOpen)}
          className={`w-full py-2.5 text-xs font-bold rounded-md transition-all flex items-center justify-center gap-2 ${
            isOpen
              ? "bg-red-600/90 hover:bg-red-500 text-white shadow-[0_0_15px_rgba(220,38,38,0,4)]"
              : "bg-green-600/90 hover:bg-green-500 text-white shadow-[0_0_15px_rgba(34,197,94,0.4)]"
          }`}
        >
          {isOpen ? <>문 닫기 (Door Open)</> : <>문 열기 (Door Close)</>}
        </button>
      </div>

      {/* 하단정보영역 */}
      <div className="space-y-3 bg-black/20 p-3 rounded-xl border border-gray-700/30">
        <InfoRow
          label="DOOR STATE"
          value={isOpen ? "OPENED" : "CLOSED"}
          valueClass={isOpen ? "text-green-400 font-bold" : "text-gray-500 font-bold"}
        />
        <InfoRow label="MODEL TYPE" value={type} valueClass="text-blue-400 font-black font-mono" />
        <InfoRow label="RATED VOLTAGE" value={info.voltage} />
        <InfoRow
          label="STATUS"
          value={info.status}
          valueClass={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${info.status === "Running" ? "bg-green-500/20 text-green-400 border border-green-500/30" : info.status === "Warning" ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30" : "bg-red-500/20 text-red-400 border border-red-500/30"}`}
        />
      </div>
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
