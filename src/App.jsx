import { useEffect, useState } from "react";
import Viewer3D from "./Viewer3D";
import { useStore } from "./useStore";


// [부품 1] 기록 등록 전용 윈도우
const LogEntryPanel = ({ compID, setCompID, temp, setTemp, status, setStatus, handleRegister }) => {
  return (
    <div className="absolute top-[10px] right-4 z-20 w-64 bg-gray-900/90 backdrop-blur-md border border-gray-700 rounded-2xl shadow-2xl p-4 font-sans border-t-gray-500/50">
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

// [부품 2] 실시간 센서 슬라이더 컨트롤러 (신규)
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
      alert(`🚨 [위험 경고] 현재 전류값이 ${currentAmp}A입니다!\n안전 제한치(600A)를 초과했습니다. 점검이 필요합니다!`);
    } else {
      alert(`✅ 센서 데이터가 정상적으로 동기화되었습니다. (현재 전류: ${currentAmp}A)`);
    }
  };

return (
    <div className="absolute top-[275px] right-4 z-20 w-64 bg-gray-900/90 backdrop-blur-md border border-gray-700 rounded-2xl shadow-2xl p-4 font-sans border-t-emerald-500/50">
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

  // 3D 뷰어 상단 유닛 네비게이터 (신규)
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
      
      {/* 대시보드(전체보기)로 돌아가는 버튼 */}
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
          <tr><th className="p-4">ID</th><th className="p-4">발생시간</th><th className="p-4">부품명</th><th className="p-4">온도</th><th className="p-4">상태</th><th className="p-4">원격 제어</th></tr>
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


  // 본문 디자인 //

return (
    <div className="flex flex-col min-h-screen bg-black text-white p-6 font-sans text-sm">
      <header className="w-full flex justify-between items-center mb-6 border-b border-gray-800 pb-4">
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

      {/* 메인 영역 */}
<main className="w-full flex gap-4 items-start flex-1 px-4 overflow-hidden">

        {/* 좌측 바*/}
            <div className="w-64 h-[calc(100vh-140px)] bg-gray-900 p-4 rounded-2xl border border-gray-800 flex flex-col gap-5 shrink-0 shadow-lg">
            <h2 className="text-lg font-black italic uppercase text-blue-500">SwitchGear</h2>
            <nav className="space-y-4 overflow-y-auto scrollbar-hide">
            <div>
              <h3 onClick={() => setIsLogMenuOpen(!isLogMenuOpen)} className="cursor-pointer text-gray-300 text-[12px] font-extrabold uppercase mb-3 flex justify-between items-center">
                로그 <span>{isLogMenuOpen ? "▾" : "▸"}</span>
              </h3>
              {isLogMenuOpen && (
                <ul className="space-y-3 text-gray-400 font-medium text-[11px] pl-1">
                  <li onClick={() => { setCurrentView("logs"); setActiveTab("general"); }} className={`hover:text-white cursor-pointer flex items-center gap-2 ${currentView === "logs" && activeTab === "general" ? "text-blue-400 font-black" : ""}`}>
                    <span className="w-1 h-1 bg-blue-500 rounded-full"></span> 일반
                  </li>
                  <li onClick={() => { setCurrentView("logs"); setActiveTab("shutdown"); }} className={`hover:text-white cursor-pointer flex items-center gap-2 ${currentView === "logs" && activeTab === "shutdown" ? "text-red-500 font-black" : ""}`}>
                    <span className="w-1 h-1 bg-red-500 rounded-full"></span> 차단
                  </li>
                </ul>
              )}
            </div>
          </nav>
        </div>
        <div className="flex-1 h-[calc(100vh-140px)] grid grid-cols-12 gap-4">
          {(currentView === "dashboard" || currentView === "device") ? (
            <>
              {/* 중앙 3D뷰어 영억 */}
              <div className="col-span-10 bg-gray-900/50 rounded-3xl border border-gray-800 relative overflow-hidden shadow-inner">
                <UnitNavigator 
                  activeTab={activeTab} 
                  onSelect={setActiveTab} 
                  currentView={currentView}
                  setCurrentView={setCurrentView}
                />
                
                {/* 3D 뷰어*/}
                <Viewer3D focusTarget={activeTab} />
                
                <div className="absolute bottom-8 left-8 text-[60px] font-black text-white/[0.02] pointer-events-none uppercase">
                  {activeTab} System
                </div>
              </div>

              {/* 우측 패널 */}
              <div className="col-span-2 h-full flex flex-col pr-2 custom-scrollbar">
                <div className="flex-1 bg-gray-900/80 backdrop-blur-md p-5 rounded-3xl border border-gray-800 shadow-2xl flex flex-col relative overflow-hidden">
                  <div className="border-b border-gray-800 pb-3 mb-6 shrink-0">
                    <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest">
                      Control Station
                    </span>
                  </div>
                  <div className="flex-1 flex flex-col gap-6 overflow-y-auto scrollbar-hide">
                    <div className="w-full">
                  <LogEntryPanel 
                          compID={compID} setCompID={setCompID}
                          temp={temp} setTemp={setTemp}
                          status={status} setStatus={setStatus}
                          handleRegister={handleRegister}
                        />
                    </div>
                    <div className="w-full">
                      <ControlSliderPanel />
                    </div> 
                  </div>
                </div>
              </div>
            </>
          ) : (
            /* 3. 로그 리스트 뷰 */
            <div className="col-span-21 bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-2xl p-6 min-h-[600px]">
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