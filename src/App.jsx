import { useEffect, useState } from "react";
import Viewer3D from "./Viewer3D";
import { useStore } from "./useStore";

// [부품] 3D 화면 리모컨
const DevControlPanel = () => {
  const { triggerTrip, togglePeakControl, resetAll } = useStore();
  return (
    <div className="absolute top-4 right-4 z-20 w-56 bg-gray-900/80 backdrop-blur-md border border-gray-700 rounded-xl shadow-2xl p-3 space-y-3 font-sans">
      <div className="flex justify-between items-center border-b border-gray-700 pb-1.5 mb-2">
        <span className="text-[9px] font-black text-blue-400 uppercase">Simulation Remote</span>
      </div>
      <button
        onClick={() => triggerTrip("unit_mcc_01")}
        className="w-full py-1.5 bg-red-600/20 border border-red-500/40 text-red-500 text-[10px] font-bold rounded hover:bg-red-600 hover:text-white transition-all"
      >
        TRIGGER MCC TRIP
      </button>
      <div className="grid grid-cols-2 gap-1.5">
        <button
          onClick={() => togglePeakControl(true)}
          className="py-1.5 bg-blue-600/20 border border-blue-500/40 text-blue-400 text-[9px] font-bold rounded uppercase"
        >
          Peak ON
        </button>
        <button
          onClick={() => togglePeakControl(false)}
          className="py-1.5 bg-gray-800 border border-gray-700 text-gray-400 text-[9px] font-bold rounded uppercase"
        >
          Peak OFF
        </button>
      </div>
      <button onClick={resetAll} className="w-full text-[8px] text-gray-600 hover:text-gray-400 transition-colors pt-1">
        [ RESET SYSTEM ]
      </button>
    </div>
  );
};

function App() {
  const {
    isLoggedIn,
    setIsLoggedIn,
    logs,
    shutdownLogs,
    fetchInitialData,
    subscribeToAll,
    activeTab,
    setActiveTab,
    addLog,
    highlightedLogId,
    setHighlight,
  } = useStore();

  // --- 상태 관리 (그룹화) ---
  const [currentView, setCurrentView] = useState("dashboard");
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

  // --- 시스템 로직 ---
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
    if (success) {
      setCompID("");
      setTemp("");
      alert("데이터가 실시간으로 등록되었습니다! ⚡");
    }
  };

  // --- 데이터 필터링 ---
  const stats = {
    normal: (logs || []).filter((l) => l.status === "Normal").length,
    warning: (logs || []).filter((l) => l.status === "Warning").length,
    critical: (logs || []).filter((l) => l.status === "Critical").length,
    shutdown: (shutdownLogs || []).length,
  };
  const filteredGeneral = (logs || []).filter((l) => l.component_id?.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredShutdown = (shutdownLogs || []).filter((l) =>
    l.component_id?.toLowerCase().includes(searchQueryShutdown.toLowerCase()),
  );

  // --- 로그인 화면 ---
  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-10 font-sans text-center">
        <div className="bg-gray-900 border border-gray-800 p-10 rounded-2xl shadow-2xl w-full max-w-sm">
          <h1 className="text-2xl font-black mb-8 tracking-widest text-blue-500 italic uppercase">SwitchGear</h1>
          <div className="space-y-4">
            <input
              type="text"
              placeholder="ID"
              className="w-full bg-black border border-gray-700 p-3 rounded-lg outline-none"
              value={idInput}
              onChange={(e) => setIdInput(e.target.value)}
            />
            <input
              type="password"
              placeholder="PASSWORD"
              className="w-full bg-black border border-gray-700 p-3 rounded-lg outline-none"
              value={pwInput}
              onChange={(e) => setPwInput(e.target.value)}
            />
            <button
              onClick={handleLogin}
              className="w-full bg-blue-600 py-3 rounded-lg font-bold hover:bg-blue-700 transition-all"
            >
              ACCESS SYSTEM
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- 테이블 컴포넌트들 ---

  // --- 일반로그 ---

  const GeneralLogTable = (
    <table className="w-full text-sm text-center">
      <thead className="text-[12px] uppercase font-black border-b border-gray-800 text-gray-500">
        <tr>
          <th className="p-4">번호</th>
          <th className="p-4">발생시간</th>
          <th className="p-4">부품명</th>
          <th className="p-4">온도</th>
          <th className="p-4">상태</th>
          <th className="p-4">원격 제어</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-800">
        {filteredGeneral.map((log) => (
          <tr key={log.id} className="hover:bg-white/[0.03] transition-colors group">
            <td className="p-4 text-gray-600">#{log.id}</td>
            <td className="p-4 text-gray-500">{new Date(log.created_at).toLocaleString()}</td>
            <td className="p-4 font-bold text-blue-400">{log.component_id}</td>
            <td className="p-4 font-black">{log.temperature}°C</td>
            <td className="p-4">
              <span
                className={`px-2 py-1 rounded text-[10px] font-bold border ${log.status === "Critical" ? "bg-red-900/30 text-red-500 border-red-500/50" : log.status === "Warning" ? "bg-yellow-900/30 text-yellow-500 border-yellow-500/50" : "bg-green-900/30 text-green-500 border-green-500/50"}`}
              >
                {log.status}
              </span>
            </td>
            <td className="p-4 text-[11px]">
              <div className="flex items-center justify-center gap-2">
                {log.is_shutdown ? (
                  <div
                    className="flex items-center gap-2 cursor-pointer hover:scale-110 transition-transform"
                    onClick={() => {
                      setActiveTab("shutdown");
                      const 관련 = shutdownLogs.find((s) => s.component_id === log.component_id);
                      if (관련) setHighlight(관련.id);
                    }}
                  >
                    <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_8px_red]"></span>
                    <span className="text-red-500 font-black border-b border-red-500/30">차단됨</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 opacity-30">
                    <span className="w-2 h-2 bg-gray-500 rounded-full"></span>
                    <span className="text-gray-400">정상 가동</span>
                  </div>
                )}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  // --- 차단 로그 ---

  const ShutdownLogTable = (
    <table className="w-full text-sm text-center">
      <thead className="text-[12px] uppercase font-black border-b border-gray-800 text-gray-400">
        <tr>
          <th className="p-4">기록 번호</th>
          <th className="p-4">참조 번호</th>
          <th className="p-4">발생 시간</th>
          <th className="p-4">부품명</th>
          <th className="p-4">동작 유형</th>
          <th className="p-4">담당자</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-800">
        {filteredShutdown.map((log) => (
          <tr
            key={log.id}
            className={`transition-all duration-700 ${highlightedLogId === log.id ? "bg-red-500/10 shadow-[inset_0_0_20px_rgba(239,68,68,0.2)]" : "hover:bg-white/[0.03] transition-colors"}`}
          >
            <td className="p-4 text-gray-600 font-medium">#{log.id}</td>
            <td className="p-4 text-blue-500/70 font-mono text-[11px]">
              {log.GL_id ? `GL-${log.GL_id}` : "단독 발생"}
            </td>
            <td className="p-4 text-gray-500">{new Date(log.created_at).toLocaleString()}</td>
            <td className="p-4 font-bold text-blue-400">{log.component_id}</td>
            <td className="p-4 font-black text-red-500">{log.action_type || "자동 차단"}</td>
            <td className="p-4 text-gray-400 font-medium">{log.operator_name || "시스템"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  // --- 시뮬레이션 로그 ---

  const SimulationLogTable = (
    <table className="w-full text-sm text-center">
      <thead className="text-[10px] uppercase font-black border-b border-gray-800 text-purple-400">
        <tr>
          <th className="p-4">ID</th>
          <th className="p-4">테스트 시각</th>
          <th className="p-4">대상 부품</th>
          <th className="p-4">시나리오</th>
          <th className="p-4">결과</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-gray-800 text-gray-400">
        <tr>
          <td className="p-4">#SIM-01</td>
          <td className="p-4">2024-05-21 10:00:00</td>
          <td className="p-4 text-blue-400 font-bold">VCB_01</td>
          <td className="p-4">강제 차단 테스트</td>
          <td className="p-4">
            <span className="text-purple-500 font-black">성공</span>
          </td>
        </tr>
      </tbody>
    </table>
  );

  return (
    <div className="flex flex-col items-center min-h-screen bg-black text-white p-6 font-sans text-sm">
      <header className="w-full max-w-[1600px] flex justify-between items-center mb-6 border-b border-gray-800 pb-4 text-gray-400 font-bold uppercase">
        <div className="cursor-pointer hover:text-white" onClick={() => setCurrentView("dashboard")}>
          SYSTEM ONLINE: SBT GLOBAL
        </div>
        <button
          onClick={() => setIsLoggedIn(false)}
          className="text-[10px] px-3 py-1 bg-gray-900 border border-gray-700 rounded hover:bg-red-900"
        >
          LOGOUT
        </button>
      </header>

      <main className="w-full max-w-[1600px] grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-2 h-[600px] bg-gray-900 p-4 rounded-2xl border border-gray-800 flex flex-col gap-5">
          <h2
            className="text-xl font-black italic uppercase cursor-pointer"
            onClick={() => setCurrentView("dashboard")}
          >
            SwitchGear
          </h2>
          <nav className="space-y-5 overflow-y-auto scrollbar-hide">
            <div>
              <h3
                onClick={() => {
                  setIsDeviceMenuOpen(!isDeviceMenuOpen);
                  setCurrentView("dashboard");
                }}
                className="cursor-pointer text-gray-300 text-[15px] font-extrabold uppercase mb-3 flex justify-between items-center hover:text-blue-400"
              >
                《 장비 열람 》 <span>{isDeviceMenuOpen ? "▾" : "▸"}</span>
              </h3>
              {isDeviceMenuOpen && (
                <ul className="space-y-2 text-gray-400 font-medium text-sm pl-1">
                  {["EHV", "LV", "MCC", "DB"].map((i) => (
                    <li
                      key={i}
                      className="hover:text-blue-400 cursor-pointer flex items-center gap-3"
                      onClick={() => setCurrentView("dashboard")}
                    >
                      <span className="w-1 h-1 bg-blue-500 rounded-full"></span> {i}
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <div>
              <h3
                onClick={() => setIsLogMenuOpen(!isLogMenuOpen)}
                className="cursor-pointer text-gray-300 text-[15px] font-extrabold uppercase mb-3 flex justify-between items-center"
              >
                《 로그리스트 》 <span>{isLogMenuOpen ? "▾" : "▸"}</span>
              </h3>
              {isLogMenuOpen && (
                <ul className="space-y-2 text-gray-400 font-medium text-sm pl-1">
                  <li
                    onClick={() => {
                      setCurrentView("logs");
                      setActiveTab("general");
                    }}
                    className={`hover:text-white cursor-pointer flex items-center gap-3 ${currentView === "logs" && activeTab === "general" ? "text-blue-400 font-black" : ""}`}
                  >
                    <span className="w-1 h-1 bg-blue-500 rounded-full"></span> 일반로그
                  </li>
                  <li
                    onClick={() => {
                      setCurrentView("logs");
                      setActiveTab("shutdown");
                    }}
                    className={`hover:text-white cursor-pointer flex items-center gap-3 ${currentView === "logs" && activeTab === "shutdown" ? "text-red-500 font-black" : ""}`}
                  >
                    <span className="w-1 h-1 bg-red-500 rounded-full"></span> 차단로그
                  </li>
                  <li
                    onClick={() => {
                      setCurrentView("logs");
                      setActiveTab("simulation");
                    }}
                    className={`hover:text-white cursor-pointer flex items-center gap-3 ${currentView === "logs" && activeTab === "simulation" ? "text-purple-400 font-black" : ""}`}
                  >
                    <span className="w-1 h-1 bg-purple-500 rounded-full"></span> 시뮬레이션 로그
                  </li>
                </ul>
              )}
            </div>
          </nav>
        </div>

        <div className="lg:col-span-10">
          {currentView === "dashboard" ? (
            <div className="space-y-6">
              <div className="grid grid-cols-4 gap-4 text-center">
                <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-xl">
                  <p className="text-[9px] text-gray-500 uppercase">Normal</p>
                  <p className="text-xl font-black text-green-500">{stats.normal}</p>
                </div>
                <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-xl">
                  <p className="text-[9px] text-gray-500 uppercase">Warning</p>
                  <p className="text-xl font-black text-yellow-500">{stats.warning}</p>
                </div>
                <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-xl">
                  <p className="text-[9px] text-gray-500 uppercase">Critical</p>
                  <p className="text-xl font-black text-red-500">{stats.critical}</p>
                </div>
                <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-xl border-red-500/30">
                  <p className="text-[9px] text-red-500 uppercase animate-pulse">Shutdown</p>
                  <p className="text-xl font-black text-red-600">{stats.shutdown}</p>
                </div>
              </div>
              <div className="grid grid-cols-12 gap-6 items-start">
                <div className="col-span-9 h-[500px] bg-gray-900/50 rounded-2xl border border-gray-800 relative overflow-hidden">
                  <DevControlPanel />
                  <Viewer3D />
                </div>
                <div className="col-span-3 h-[500px] bg-gray-900 p-4 rounded-2xl border border-gray-800 flex flex-col justify-start gap-4">
                  <h3 className="text-blue-400 font-bold uppercase text-sm border-b border-gray-800 pb-2">기록 등록</h3>
                  <div className="space-y-4 pt-4">
                    <div className="space-y-1.5">
                      <p className="text-[10px] text-gray-500 uppercase px-1">장비 ID</p>
                      <input
                        className="w-full bg-black border border-gray-700 p-2.5 rounded-lg outline-none text-xs"
                        placeholder="예: unit_mcc_01"
                        value={compID}
                        onChange={(e) => setCompID(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-[10px] text-gray-500 uppercase px-1">온도 (°C)</p>
                      <input
                        type="number"
                        className="w-full bg-black border border-gray-700 p-2.5 rounded-lg outline-none text-xs"
                        placeholder="0"
                        value={temp}
                        onChange={(e) => setTemp(e.target.value)}
                      />
                    </div>
                    <div className="space-y-1.5">
                      <p className="text-[10px] text-gray-500 uppercase px-1">상태 설정</p>
                      <select
                        className="w-full bg-black border border-gray-700 p-2.5 rounded-lg outline-none text-xs"
                        value={status}
                        onChange={(e) => setStatus(e.target.value)}
                      >
                        <option value="Normal">NORMAL</option>
                        <option value="Warning">WARNING</option>
                        <option value="Critical">CRITICAL</option>
                      </select>
                    </div>
                    <button
                      onClick={handleRegister}
                      className="w-full bg-blue-600 py-3 rounded-xl font-bold hover:bg-blue-700 transition-all active:scale-95 text-xs mt-4"
                    >
                      SUBMIT LOG
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl p-6 min-h-[600px]">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-black uppercase text-blue-500">
                  {activeTab === "general"
                    ? "General Activity Logs"
                    : activeTab === "shutdown"
                      ? "System Shutdown Logs"
                      : "Simulation Test Logs"}
                </h2>
                <input
                  type="text"
                  placeholder="검색..."
                  className="bg-black border border-gray-700 p-2.5 rounded-lg text-xs w-64 text-gray-300 outline-none focus:border-blue-500 transition-all"
                  value={
                    activeTab === "general"
                      ? searchQuery
                      : activeTab === "shutdown"
                        ? searchQueryShutdown
                        : searchQuerySimulation
                  }
                  onChange={(e) => {
                    const 값 = e.target.value;
                    if (activeTab === "general") setSearchQuery(값);
                    else if (activeTab === "shutdown") setSearchQueryShutdown(값);
                    else setSearchQuerySimulation(값);
                  }}
                />
              </div>
              <div className="overflow-x-auto">
                {activeTab === "general"
                  ? GeneralLogTable
                  : activeTab === "shutdown"
                    ? ShutdownLogTable
                    : SimulationLogTable}
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
