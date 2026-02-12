import React, { useState } from "react";

// [부품 1] 기록 등록 전용 윈도우 (위치 속성 제거 완료)
const LogEntryPanel = ({ compID, setCompID, temp, setTemp, status, setStatus, handleRegister }) => {
  return (
    <div className="w-full bg-gray-900/40 border border-gray-700/50 rounded-2xl shadow-xl p-4 font-sans border-t-blue-500/30">
      <div className="flex justify-between items-center border-b border-gray-800 pb-2 mb-3">
        <span className="text-[10px] font-black text-gray-400 uppercase tracking-wider">Log Entry System</span>
      </div>
      <div className="space-y-3">
        <input className="w-full bg-black/50 border border-gray-700 p-2 rounded-lg outline-none text-[11px] text-blue-400" placeholder="장비 ID" value={compID} onChange={(e) => setCompID(e.target.value)} />
        <input type="number" className="w-full bg-black/50 border border-gray-700 p-2 rounded-lg outline-none text-[11px]" placeholder="온도 (°C)" value={temp} onChange={(e) => setTemp(e.target.value)} />
        <select className="w-full bg-black/50 border border-gray-700 p-2 rounded-lg outline-none text-[11px] text-gray-300" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Normal">NORMAL</option><option value="Warning">WARNING</option><option value="Critical">CRITICAL</option>
        </select>
        <button onClick={handleRegister} className="w-full bg-blue-600 py-2.5 rounded-lg font-black text-[11px] hover:bg-blue-500 transition-all active:scale-95">SUBMIT LOG</button>
      </div>
    </div>
  );
};

// [부품 2] 실시간 센서 슬라이더 (위치 속성 제거 완료)
const ControlSliderPanel = () => {
  const [values, setValues] = useState({ amp: 50, temp: 40, hum: 40 });
  const handleChange = (key, val) => setValues(prev => ({ ...prev, [key]: val }));
  const handleApply = () => {
    const currentAmp = Number(values.amp);
    if (currentAmp > 600) alert(`🚨 [위험 경고] 현재 전류값이 ${currentAmp}A입니다!`);
    else alert(`✅ 데이터 동기화 완료: ${currentAmp}A`);
  };

  return (
    <div className="w-full bg-gray-900/40 border border-gray-700/50 rounded-2xl shadow-xl p-4 font-sans border-t-emerald-500/30">
      <div className="flex justify-between items-center border-b border-gray-800 pb-2 mb-4">
        <span className="text-[10px] font-black text-emerald-400 uppercase tracking-wider">Sensor Calibration</span>
        <span className="text-[9px] text-gray-500 italic">Manual Mode</span>
      </div>
      <div className="space-y-5">
        {/* 전류 슬라이더 */}
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-bold">
            <span className="text-gray-400">전류 (Current)</span>
            <span className={values.amp > 600 ? "text-red-500 font-black" : "text-emerald-400"}>{values.amp} A</span>
          </div>
          <input type="range" min="0" max="1000" value={values.amp} onChange={(e) => handleChange('amp', e.target.value)} className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500" />
        </div>
        {/* 온도 슬라이더 */}
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-bold">
            <span className="text-gray-400">온도 (Temp)</span>
            <span className="text-orange-400">{values.temp} °C</span>
          </div>
          <input type="range" min="-20" max="100" step="0.1" value={values.temp} onChange={(e) => handleChange('temp', e.target.value)} className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-orange-500" />
        </div>
      </div>
      <button onClick={handleApply} className="w-full mt-4 py-2 text-[9px] text-gray-500 hover:text-emerald-500 transition-colors font-bold uppercase tracking-widest border-t border-gray-800">Apply Live Data</button>
    </div>
  );
};

// 메인 우측 패널 통합 컴포넌트
const RightPanel = (props) => {
  return (
    <div className="col-span-2 h-full flex flex-col pr-2 custom-scrollbar">
      <div className="flex-1 bg-gray-900/80 backdrop-blur-md p-5 rounded-3xl border border-gray-800 shadow-2xl flex flex-col relative overflow-hidden">
        <header className="border-b border-gray-800 pb-3 mb-6 shrink-0">
          <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">Control Station</span>
        </header>
        <div className="flex-1 flex flex-col gap-6 overflow-y-auto scrollbar-hide">
          <LogEntryPanel {...props} />
          <ControlSliderPanel />
        </div>
      </div>
    </div>
  );
};

export default RightPanel;