import React from "react";
import Viewer3D from "../Viewer3D"; // 경로 확인 필요

// 3D 뷰어 상단 유닛 네비게이터 (내부 컴포넌트로 포함)
const UnitNavigator = ({ activeTab, onSelect, currentView, setCurrentView }) => {
  const units = ["EHV", "LV", "MCC", "DP"];
  
  return (
    <div className="absolute top-[20px] left-5 z-30 flex items-center gap-2 p-1.5 bg-gray-600/40 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
      {units.map((unit) => {
        const isActive = activeTab === unit && currentView === "device";
        return (
          <button
            key={unit}
            onClick={() => {
              setCurrentView("device");
              onSelect(unit);
            }}
            className={`px-4 py-2 rounded-xl text-[11px] font-black transition-all duration-300 tracking-tighter
              ${isActive 
                ? "bg-blue-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)] scale-105 border border-blue-400/50" 
                : "text-gray-400 hover:bg-white/5 hover:text-gray-200 border border-transparent"
              }`}
          >
            {unit}
          </button>
        );
      })}
      
      <div className="w-[1px] h-4 bg-white/10 mx-1" />
      <button
        onClick={() => setCurrentView("dashboard")}
        className={`px-3 py-2 rounded-xl text-[10px] font-bold transition-all
          ${currentView === "dashboard" ? "text-blue-400" : "text-gray-500 hover:text-gray-300"}`}
      >
        ALL
      </button>
    </div>
  );
};

const CenterViewer = ({ activeTab, setActiveTab, currentView, setCurrentView }) => {
  return (
    <div className="col-span-10 bg-gray-900/50 rounded-3xl border border-gray-800 relative overflow-hidden shadow-inner h-full">
      {/* 유닛 네비게이터 */}
      <UnitNavigator 
        activeTab={activeTab} 
        onSelect={setActiveTab} 
        currentView={currentView}
        setCurrentView={setCurrentView}
      />
      
      {/* 3D 뷰어 메인 */}
      <Viewer3D focusTarget={activeTab} />
      
      {/* 배경 장식 텍스트 */}
      <div className="absolute bottom-8 left-8 text-[60px] font-black text-white/[0.02] pointer-events-none uppercase">
        {activeTab} System
      </div>
    </div>
  );
};

export default CenterViewer;