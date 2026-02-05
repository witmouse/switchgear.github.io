import React from 'react';
import useStore from '../../store/useStore';

const DevControlPanel = () => {
  const { units, updateUnitData, triggerTrip, togglePeakControl, resetAll } = useStore();

  // 각 유닛의 현재 상태값 가져오기 (없으면 0 처리)
  const mcc = units.find((u) => u.type === 'MCC') || {};
  const ehv = units.find((u) => u.type === 'EHV') || {};
  const dp = units.find((u) => u.type === 'DP') || {};
  
  // 피크제어 상태 확인 (아무 비중요 설비나 하나 확인)
  const isPeakActive = mcc.is_shedding || false;

  return (
    <div className="fixed bottom-4 right-4 w-80 bg-black/80 text-white p-4 rounded-lg shadow-xl backdrop-blur-md z-50 text-xs">
      <h3 className="text-sm font-bold mb-4 border-b border-gray-600 pb-2">
        🛠️ 3D 시나리오 테스트 패널
      </h3>

      {/* 1. 과부하 시나리오 (MCC) */}
      <div className="mb-4 space-y-2">
        <div className="flex justify-between">
          <label className="font-bold text-orange-400">🔥 시나리오 1: 과부하</label>
          <span>{mcc.current_amp?.toFixed(0)} A</span>
        </div>
        <input
          type="range"
          min="0"
          max="600"
          value={mcc.current_amp || 0}
          className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer"
          onChange={(e) => updateUnitData(mcc.id, 'current_amp', Number(e.target.value))}
        />
        <button
          onClick={() => triggerTrip(mcc.id)}
          className="w-full py-1 bg-red-600 hover:bg-red-700 text-white rounded mt-1 font-bold"
        >
          🚨 강제 차단 (Trip + 연쇄)
        </button>
      </div>

      {/* 2. 부분방전 시나리오 (EHV) */}
      <div className="mb-4 space-y-2">
        <div className="flex justify-between">
          <label className="font-bold text-cyan-400">⚡ 시나리오 2: 부분방전</label>
          <span>PD: {ehv.pd_level || 0}</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={ehv.pd_level || 0}
          className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer"
          onChange={(e) => updateUnitData(ehv.id, 'pd_level', Number(e.target.value))}
        />
      </div>

      {/* 3. 습기/결로 시나리오 (DP) */}
      <div className="mb-4 space-y-2">
        <div className="flex justify-between">
          <label className="font-bold text-blue-300">💧 시나리오 3: 습기/결로</label>
          <span>습도: {dp.humidity || 0}%</span>
        </div>
        <input
          type="range"
          min="0"
          max="100"
          value={dp.humidity || 0}
          className="w-full h-2 bg-gray-600 rounded-lg appearance-none cursor-pointer"
          onChange={(e) => updateUnitData(dp.id, 'humidity', Number(e.target.value))}
        />
      </div>

      {/* 4. 피크전력 제어 시나리오 (전체) */}
      <div className="mb-4 pt-2 border-t border-gray-600">
        <label className="font-bold text-gray-300 block mb-2">📉 시나리오 4: 피크 제어</label>
        <button
          onClick={() => togglePeakControl(!isPeakActive)}
          className={`w-full py-2 rounded font-bold transition-all ${
            isPeakActive ? 'bg-green-600 text-white' : 'bg-gray-600 text-gray-300'
          }`}
        >
          {isPeakActive ? '🟢 제어 중 (Active)' : '⚪ 대기 중 (Inactive)'}
        </button>
      </div>

      {/* 초기화 버튼 */}
      <button
        onClick={resetAll}
        className="w-full py-1 border border-gray-500 hover:bg-gray-700 rounded text-gray-400"
      >
        ↺ 전체 초기화
      </button>
    </div>
  );
};

export default DevControlPanel;