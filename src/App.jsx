import { useEffect, useState } from "react";
import Viewer3D from "./Viewer3D";
import { useStore } from "./useStore";

// [부품 1] 시뮬레이션 전용 리모컨
const SimulationRemote = () => {
  const { triggerTrip, togglePeakControl, resetAll } = useStore();
  return (
    <div className="absolute top-4 right-4 z-20 w-64 bg-gray-900/90 backdrop-blur-md border border-gray-700 rounded-2xl shadow-2xl p-4 font-sans border-t-blue-500/50">
      <div className="flex justify-between items-center border-b border-gray-800 pb-2 mb-3">
        <span className="text-[10px] font-black text-blue-400 uppercase tracking-wider">Simulation Remote</span>
      </div>
      <button onClick={() => triggerTrip('unit_mcc_01')} className="w-full py-2 bg-red-600/20 border border-red-500/40 text-red-500 text-[10px] font-bold rounded-lg hover:bg-red-600 hover:text-white transition-all mb-2">TRIGGER MCC TRIP</button>
      <div className="grid grid-cols-2 gap-2 mb-3">
        <button onClick={() => togglePeakControl(true)} className="py-2 bg-blue-600/20 border border-blue-500/40 text-blue-400 text-[9px] font-bold rounded-lg uppercase">Peak ON</button>
        <button onClick={() => togglePeakControl(false)} className="py-2 bg-gray-800 border border-gray-700 text-gray-400 text-[9px] font-bold rounded-lg uppercase">Peak OFF</button>
      </div>
      <button onClick={resetAll} className="w-full text-[9px] text-gray-600 hover:text-gray-400 transition-colors pt-1 italic border-t border-gray-800 mt-1">[ RESET SYSTEM ]</button>
    </div>
  );
};

// [부품 2] 기록 등록 전용 윈도우
const LogEntryPanel = ({ compID, setCompID, temp, setTemp, status, setStatus, handleRegister }) => {
  return (
    <div className="absolute top-[220px] right-4 z-20 w-64 bg-gray-900/90 backdrop-blur-md border border-gray-700 rounded-2xl shadow-2xl p-4 font-sans border-t-gray-500/50">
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

// [부품 3] 실시간 센서 슬라이더 컨트롤러 (신규)
const ControlSliderPanel = () => {
  const [values, setValues] = useState({
    amp: 50,
    temp: 40,
    hum: 40
  });

  const handleChange = (key, val) => {
    setValues(prev => ({ ...prev, [key]: val }));
  };
const handleApply = () => {
    const currentAmp = Number(values.amp);
    if (currentAmp > 600) {
      alert(`🚨 [위험 경고] 현재 전류값이 ${currentAmp}A입니다!\n안전 제한치(600A)를 초과했습니다. 즉시 점검이 필요합니다!`);
    } else {
      alert(`✅ 센서 데이터가 정상적으로 동기화되었습니다. (현재 전류: ${currentAmp}A)`);
    }
  };

return (
    <div className="absolute top-[485px] right-4 z-20 w-64 bg-gray-900/90 backdrop-blur-md border border-gray-700 rounded-2xl shadow-2xl p-4 font-sans border-t-emerald-500/50">
      <div className="flex justify-between items-center border-b border-gray-800 pb-2 mb-4">
        <span className="text-[10px] font-black text-emerald-400 uppercase tracking-wider">Sensor Calibration</span>
        <span className="text-[9px] text-gray-500 italic">Manual Mode</span>
      </div>

      <div className="space-y-5">
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-bold">
            <span className="text-gray-400">전류 (Current)</span>
            <span className={values.amp > 600 ? "text-red-500 animate-pulse font-black" : "text-emerald-400"}>
              {values.amp} A
            </span>
          </div>
          <input type="range" min="0" max="1000" step="1" value={values.amp} onChange={(e) => handleChange('amp', e.target.value)}
            className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-emerald-500" />
        </div>

        {/* 온도 슬라이더 */}
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-bold">
            <span className="text-gray-400">온도 (Temp)</span>
            <span className="text-orange-400">{values.temp} °C</span>
          </div>
          <input 
            type="range" min="-20" max="100" step="0.1"
            value={values.temp}
            onChange={(e) => handleChange('temp', e.target.value)}
            className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
          />
        </div>

        {/* 습도 슬라이더 */}
        <div className="space-y-2">
          <div className="flex justify-between text-[10px] font-bold">
            <span className="text-gray-400">습도 (Humidity)</span>
            <span className="text-blue-400">{values.hum} %</span>
          </div>
          <input 
            type="range" min="0" max="100" step="1"
            value={values.hum}
            onChange={(e) => handleChange('hum', e.target.value)}
            className="w-full h-1 bg-gray-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
        </div>
      </div>
      
      <div className="mt-4 pt-3 border-t border-gray-800 flex justify-center">
        <button onClick={handleApply}
        className="text-[9px] text-gray-600 hover:text-emerald-500 transition-colors font-bold uppercase tracking-widest">
          Apply Live Data
        </button>
      </div>
    </div>
  );
};

function App() {
  const { isLoggedIn, setIsLoggedIn, logs, shutdownLogs, fetchInitialData, subscribeToAll, activeTab, setActiveTab, addLog, highlightedLogId, setHighlight } = useStore();

  // 1. 상태 관리
  const [currentView, setCurrentView] = useState('dashboard');
  const [isLogMenuOpen, setIsLogMenuOpen] = useState(true);
  const [isDeviceMenuOpen, setIsDeviceMenuOpen] = useState(true);
  const [compID, setCompID] = useState("");
  const [temp, setTemp] = useState("");
  const [status, setStatus] = useState("Normal");
  const [idInput, setIdInput] = useState("");
  const [pwInput, setPwInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchQueryShutdown, setSearchQueryShutdown] = useState("");
  const [searchQuerySimulation, setSearchQuerySimulation] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  // 2. 검색 필터링 (순서 중요: 먼저 선언되어야 함)
  const filteredGeneral = (logs || []).filter(l => l.component_id?.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredShutdown = (shutdownLogs || []).filter(l => l.component_id?.toLowerCase().includes(searchQueryShutdown.toLowerCase()));

  // 3. 페이지네이션 계산
  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentGeneralLogs = filteredGeneral.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredGeneral.length / itemsPerPage);

  // 4. 통계 계산
  const stats = {
    normal: (logs || []).filter((l) => l.status === "Normal").length,
    warning: (logs || []).filter((l) => l.status === "Warning").length,
    critical: (logs || []).filter((l) => l.status === "Critical").length,
    shutdown: (shutdownLogs || []).length,
  };

  // 5. 사이드 이펙트
  useEffect(() => { setCurrentPage(1); }, [searchQuery]);

  useEffect(() => {
    if (isLoggedIn) {
      fetchInitialData();
      const unsubscribe = subscribeToAll();
      return () => unsubscribe();
    }
  }, [isLoggedIn, fetchInitialData, subscribeToAll]);

  const handleLogin = () => {
    if (idInput === "sg" && pwInput === "123") setIsLoggedIn(true);
    else alert("정보가 틀렸습니다.");
  };

  const handleRegister = async () => {
    const success = await addLog(compID, temp, status);
    if (success) { setCompID(""); setTemp(""); alert("데이터가 실시간으로 등록되었습니다! ⚡"); }
  };

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-10 font-sans text-center">
        <div className="bg-gray-900 border border-gray-800 p-10 rounded-2xl shadow-2xl w-full max-w-sm">
          <h1 className="text-2xl font-black mb-8 tracking-widest text-blue-500 italic uppercase">SwitchGear</h1>
          <div className="space-y-4">
            <input type="text" placeholder="ID" className="w-full bg-black border border-gray-700 p-3 rounded-lg outline-none" value={idInput} onChange={(e) => setIdInput(e.target.value)} />
            <input type="password" placeholder="PASSWORD" className="w-full bg-black border border-gray-700 p-3 rounded-lg outline-none" value={pwInput} onChange={(e) => setPwInput(e.target.value)} />
            <button onClick={handleLogin} className="w-full bg-blue-600 py-3 rounded-lg font-bold hover:bg-blue-700 transition-all">ACCESS SYSTEM</button>
          </div>
        </div>
      </div>
    );
  }

  // --- 테이블 컴포넌트들 ---
  const GeneralLogTable = (
    <div className="flex flex-col h-full justify-between">
      <table className="w-full text-sm text-center">
        <thead className="text-[12px] uppercase font-black border-b border-gray-800 text-gray-500">
          <tr><th className="p-4">번호</th><th className="p-4">발생시간</th><th className="p-4">부품명</th><th className="p-4">온도</th><th className="p-4">상태</th><th className="p-4">원격 제어</th></tr>
        </thead>
        <tbody className="divide-y divide-gray-800">
          {currentGeneralLogs.map((log) => (
            <tr key={log.id} className="hover:bg-white/[0.03] transition-colors group">
              <td className="p-4 text-gray-600">#{log.id}</td>
              <td className="p-4 text-gray-500">{new Date(log.created_at).toLocaleString()}</td>
              <td className="p-4 font-bold text-blue-400">{log.component_id}</td>
              <td className="p-4 font-black">{log.temperature}°C</td>
              <td className="p-4">
                <span className={`px-2 py-1 rounded text-[10px] font-bold border ${log.status === "Critical" ? "bg-red-900/30 text-red-500 border-red-500/50" : log.status === "Warning" ? "bg-yellow-900/30 text-yellow-500 border-yellow-500/50" : "bg-green-900/30 text-green-500 border-green-500/50"}`}>{log.status}</span>
              </td>
              <td className="p-4 text-[11px]">
                <div className="flex items-center justify-center gap-2">
                  {log.is_shutdown ? (
                    <div className="flex items-center gap-2 cursor-pointer hover:scale-110 transition-transform" onClick={() => { setActiveTab("shutdown"); const 관련 = shutdownLogs.find((s) => s.component_id === log.component_id); if (관련) setHighlight(관련.id); }}>
                      <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_red]"></span>
                      <span className="text-red-500 font-black border-b border-red-500/30">차단됨</span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 opacity-30"><span className="w-2 h-2 bg-gray-500 rounded-full"></span><span className="text-gray-400">정상 가동</span></div>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8 pb-4">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button key={pageNum} onClick={() => setCurrentPage(pageNum)} className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${currentPage === pageNum ? 'bg-blue-600 text-white shadow-[0_0_12px_rgba(37,99,235,0.4)] border border-blue-400/50' : 'bg-gray-800 text-gray-500 border border-gray-700 hover:bg-gray-700 hover:text-gray-300'}`}>{pageNum}</button>
          ))}
        </div>
      )}
    </div>
  );

  const ShutdownLogTable = (
    <table className="w-full text-sm text-center">
      <thead className="text-[12px] uppercase font-black border-b border-gray-800 text-gray-400">
        <tr><th className="p-4">기록 번호</th><th className="p-4">참조 번호</th><th className="p-4">발생 시간</th><th className="p-4">부품명</th><th className="p-4">동작 유형</th><th className="p-4">담당자</th></tr>
      </thead>
      <tbody className="divide-y divide-gray-800">
        {filteredShutdown.map((log) => (
          <tr key={log.id} className={`transition-all duration-700 ${highlightedLogId === log.id ? "bg-red-500/10 shadow-[inset_0_0_20px_rgba(239,68,68,0.2)]" : "hover:bg-white/[0.03] transition-colors"}`}>
            <td className="p-4 text-gray-600 font-medium">#{log.id}</td>
            <td className="p-4 text-blue-500/70 font-mono text-[11px]">{log.GL_id ? `GL-${log.GL_id}` : "단독 발생"}</td>
            <td className="p-4 text-gray-500">{new Date(log.created_at).toLocaleString()}</td>
            <td className="p-4 font-bold text-blue-400">{log.component_id}</td>
            <td className="p-4 font-black text-red-500">{log.action_type || "자동 차단"}</td>
            <td className="p-4 text-gray-400 font-medium">{log.operator_name || "시스템"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const SimulationLogTable = (
    <table className="w-full text-sm text-center">
      <thead className="text-[10px] uppercase font-black border-b border-gray-800 text-purple-400">
        <tr><th className="p-4">ID</th><th className="p-4">테스트 시각</th><th className="p-4">대상 부품</th><th className="p-4">시나리오</th><th className="p-4">결과</th></tr>
      </thead>
      <tbody className="divide-y divide-gray-800 text-gray-400">
        <tr><td className="p-4">#SIM-01</td><td className="p-4">2024-05-21 10:00:00</td><td className="p-4 text-blue-400 font-bold">VCB_01</td><td className="p-4">강제 차단 테스트</td><td className="p-4"><span className="text-purple-500 font-black">성공</span></td></tr>
      </tbody>
    </table>
  );

  return (
    <div className="flex flex-col items-center min-h-screen bg-black text-white p-6 font-sans text-sm">
      <header className="w-full max-w-[1600px] flex justify-between items-center mb-8 border-b border-gray-800 pb-4">
        <div className="text-gray-400 font-bold uppercase cursor-pointer hover:text-white" onClick={() => setCurrentView('dashboard')}>
          SYSTEM ONLINE: <span className="text-blue-500">SBT GLOBAL</span>
        </div>
        {currentView === 'dashboard' && (
          <div className="flex items-center gap-3">
            {[
              { label: 'Normal', val: stats.normal, col: 'green' },
              { label: 'Warning', val: stats.warning, col: 'yellow' },
              { label: 'Critical', val: stats.critical, col: 'red' },
              { label: 'Shutdown', val: stats.shutdown, col: 'red', pulse: true }
            ].map((item, i) => (
              <div key={i} className={`flex items-center justify-between min-w-[130px] px-5 py-1.5 bg-gray-900/60 border border-${item.col}-500/20 rounded-full shadow-lg`}>
                <span className={`text-[9px] font-black uppercase tracking-widest ${item.pulse ? 'text-red-500 animate-pulse' : 'text-gray-500'}`}>{item.label}</span>
                <span className={`text-base font-black text-${item.col}-500 ml-4`}>{item.val}</span>
              </div>
            ))}
          </div>
        )}
        <button onClick={() => setIsLoggedIn(false)} className="text-[10px] px-3 py-1 bg-gray-900 border border-gray-700 rounded hover:bg-red-900 uppercase font-bold">Logout</button>
      </header>
      <main className="w-full max-w-[1600px] grid grid-cols-12 gap-6 items-start">
        <div className="col-span-2 h-[1000px] bg-gray-900 p-4 rounded-2xl border border-gray-800 flex flex-col gap-5">
          <h2 className="text-xl font-black italic uppercase cursor-pointer" onClick={() => setCurrentView("dashboard")}>SwitchGear</h2>
          <nav className="space-y-5 overflow-y-auto scrollbar-hide">
            <div>
              <h3 onClick={() => { setIsDeviceMenuOpen(!isDeviceMenuOpen); setCurrentView("dashboard"); }} className="cursor-pointer text-gray-300 text-[15px] font-extrabold uppercase mb-3 flex justify-between items-center hover:text-blue-400">《 장비 열람 》 <span>{isDeviceMenuOpen ? "▾" : "▸"}</span></h3>
             {isDeviceMenuOpen && (
              <ul className="space-y-2 text-gray-400 font-medium text-sm pl-1">
                {["EHV", "LV", "MCC", "DP"].map((i) => (
                  <li
                    key={i}
                    className={`hover:text-blue-400 cursor-pointer flex items-center gap-3 
                      ${currentView === "device" && activeTab === i ? "text-blue-400 font-black" : ""}`}
                    onClick={() => {
                      setCurrentView("device"); 
                      setActiveTab(i); 
                    }}
                  >
                    <span className="w-1 h-1 bg-blue-500 rounded-full"></span> {i}
                  </li>
                ))}
              </ul>
            )}
            </div>
            <div>
              <h3 onClick={() => setIsLogMenuOpen(!isLogMenuOpen)} className="cursor-pointer text-gray-300 text-[15px] font-extrabold uppercase mb-3 flex justify-between items-center">《 로그리스트 》 <span>{isLogMenuOpen ? "▾" : "▸"}</span></h3>
              {isLogMenuOpen && (
                <ul className="space-y-2 text-gray-400 font-medium text-sm pl-1">
                  <li onClick={() => { setCurrentView("logs"); setActiveTab("general"); }} className={`hover:text-white cursor-pointer flex items-center gap-3 ${currentView === "logs" && activeTab === "general" ? "text-blue-400 font-black" : ""}`}><span className="w-1 h-1 bg-blue-500 rounded-full"></span> 일반로그</li>
                  <li onClick={() => { setCurrentView("logs"); setActiveTab("shutdown"); }} className={`hover:text-white cursor-pointer flex items-center gap-3 ${currentView === "logs" && activeTab === "shutdown" ? "text-red-500 font-black" : ""}`}><span className="w-1 h-1 bg-red-500 rounded-full"></span> 차단로그</li>
                  <li onClick={() => { setCurrentView("logs"); setActiveTab("simulation"); }} className={`hover:text-white cursor-pointer flex items-center gap-3 ${currentView === "logs" && activeTab === "simulation" ? "text-purple-400 font-black" : ""}`}><span className="w-1 h-1 bg-purple-500 rounded-full"></span> 시뮬레이션 로그</li>
                </ul>
              )}
            </div>
          </nav>
        </div>

          {/* 본문 컨텐츠 시작 구역 */}
          <div className="col-span-10">
            {/* 1. 대시보드 뷰 */}
            {currentView === "dashboard" ? (
              <div className="col-span-12 h-[1000px] bg-gray-900/50 rounded-3xl border border-gray-800 relative overflow-hidden shadow-inner">
                <SimulationRemote />
                <LogEntryPanel compID={compID} setCompID={setCompID} temp={temp} setTemp={setTemp} status={status} setStatus={setStatus} handleRegister={handleRegister} />
                <ControlSliderPanel />
               <Viewer3D/>
              </div>
            ) 
            /* 2. 장비 상세 뷰 (EHV, LV 등을 눌렀을 때) */
            : currentView === "device" ? (
              <div className="col-span-12 h-[1000px] bg-gray-900/50 rounded-3xl border border-gray-800 relative overflow-hidden shadow-inner">
                {/* 타이틀 구역 */}
                <div className="absolute top-8 left-8 z-20 pointer-events-none">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="w-3 h-3 bg-blue-500 rounded-full animate-pulse shadow-[0_0_10px_#3b82f6]"></span>
                    <h2 className="text-4xl font-black text-white uppercase tracking-tighter">{activeTab} Unit</h2>
                  </div>
                  <p className="text-xs text-blue-400/60 font-bold tracking-[0.2em] uppercase pl-6">Live 3D Digital Twin Monitoring</p>
                </div>

                            <LogEntryPanel 
                  compID={compID} setCompID={setCompID}
                  temp={temp} setTemp={setTemp}
                  status={status} setStatus={setStatus}
                  handleRegister={handleRegister}
                />
                
                <SimulationRemote /> 
                <ControlSliderPanel />
                <Viewer3D focusTarget={activeTab} />
                
                <div className="absolute bottom-8 right-8 text-[60px] font-black text-white/[0.02] pointer-events-none uppercase">
                      {activeTab} System
                    </div>
                  </div>
            )
            /* 3. 나머지: 로그 리스트 뷰 */
            : (
              <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl p-6 min-h-[600px]">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-black uppercase text-blue-500">
                    {activeTab === "general" ? "General Activity Logs" : activeTab === "shutdown" ? "System Shutdown Logs" : "Simulation Test Logs"}
                  </h2>
                  <input 
                    type="text" 
                    placeholder="검색..." 
                    className="bg-black border border-gray-700 p-2.5 rounded-lg text-xs w-64 text-gray-300 outline-none focus:border-blue-500 transition-all" 
                    value={activeTab === "general" ? searchQuery : activeTab === "shutdown" ? searchQueryShutdown : searchQuerySimulation} 
                    onChange={(e) => { 
                      const 값 = e.target.value; 
                      if (activeTab === "general") setSearchQuery(값); 
                      else if (activeTab === "shutdown") setSearchQueryShutdown(값); 
                      else setSearchQuerySimulation(값); 
                    }} 
                  />
                </div>
                <div className="overflow-x-auto">
                  {activeTab === "general" ? GeneralLogTable : activeTab === "shutdown" ? ShutdownLogTable : SimulationLogTable}
                </div>
              </div>
            )}
          </div>
      </main>
    </div>
  );
}

export default App;