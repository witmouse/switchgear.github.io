import { useEffect, useState } from "react";
import { useStore } from "./useStore";

import LeftSidebar from "./MainLayout/LeftSidebar";
import CenterViewer from "./MainLayout/CenterViewer";
import RightPanel from "./MainLayout/RightPanel";
import LogTableView from "./MainLayout/LogTableView";

function App() {
  const { 
    isLoggedIn, setIsLoggedIn, logs, shutdownLogs, fetchInitialData, 
    subscribeToAll, activeTab, setActiveTab, addLog, highlightedLogId, setHighlight 
  } = useStore();

  // --- 상태 관리 ---
  const [currentView, setCurrentView] = useState('dashboard');
  const [isLogMenuOpen, setIsLogMenuOpen] = useState(true);
  const [compID, setCompID] = useState("");
  const [temp, setTemp] = useState("");
  const [status, setStatus] = useState("Normal");
  const [idInput, setIdInput] = useState("");
  const [pwInput, setPwInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchQueryShutdown, setSearchQueryShutdown] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 15;

  // --- 데이터 가공 로직 (필터링 및 페이지네이션) ---
  const filteredGeneral = (logs || []).filter(l => l.component_id?.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredShutdown = (shutdownLogs || []).filter(l => l.component_id?.toLowerCase().includes(searchQueryShutdown.toLowerCase()));

  const indexOfLastItem = currentPage * itemsPerPage;
  const indexOfFirstItem = indexOfLastItem - itemsPerPage;
  const currentGeneralLogs = filteredGeneral.slice(indexOfFirstItem, indexOfLastItem);
  const totalPages = Math.ceil(filteredGeneral.length / itemsPerPage);

  const stats = {
    normal: (logs || []).filter((l) => l.status === "Normal").length,
    warning: (logs || []).filter((l) => l.status === "Warning").length,
    critical: (logs || []).filter((l) => l.status === "Critical").length,
    shutdown: (shutdownLogs || []).length,
  };

  // --- 사이드 이펙트 ---
  useEffect(() => { setCurrentPage(1); }, [searchQuery]);
  
  useEffect(() => {
    if (isLoggedIn) {
      fetchInitialData();
      const unsubscribe = subscribeToAll();
      return () => unsubscribe();
    }
  }, [isLoggedIn, fetchInitialData, subscribeToAll]);

  // --- 핸들러 함수 ---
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

  // --- 로그인 화면 ---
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

  // --- 메인 레이아웃 ---
  return (
    <div className="flex flex-col min-h-screen bg-black text-white p-6 font-sans text-sm">
      {/* 글로벌 헤더 */}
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
              <div key={i} className="flex items-center justify-between min-w-[130px] px-5 py-1.5 bg-gray-900/60 border border-gray-500/10 rounded-full shadow-lg">
                <span className={`text-[9px] font-black uppercase tracking-widest ${item.pulse ? 'text-red-500 animate-pulse' : 'text-gray-500'}`}>{item.label}</span>
                <span className={`text-base font-black text-${item.col}-500 ml-4`}>{item.val}</span>
              </div>
            ))}
          </div>
        )}
        <button onClick={() => setIsLoggedIn(false)} className="text-[10px] px-3 py-1 bg-gray-900 border border-gray-700 rounded hover:bg-red-900 uppercase font-bold transition-colors">Logout</button>
      </header>


        {/* 메인 콘텐츠 구역  */}
      <main className="w-full flex gap-4 items-start flex-1 px-4 overflow-hidden">
        <LeftSidebar 
          currentView={currentView} 
          setCurrentView={setCurrentView}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          isLogMenuOpen={isLogMenuOpen}
          setIsLogMenuOpen={setIsLogMenuOpen}
        />
        <div className="flex-1 h-[calc(100vh-140px)] grid grid-cols-12 gap-4">
          {(currentView === "dashboard" || currentView === "device") ? (
            <>
              <CenterViewer 
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                currentView={currentView}
                setCurrentView={setCurrentView}
              />
              <RightPanel 
                compID={compID} setCompID={setCompID}
                temp={temp} setTemp={setTemp}
                status={status} setStatus={setStatus}
                handleRegister={handleRegister}
              />
            </>
          ) : (
            <LogTableView 
              activeTab={activeTab}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              searchQueryShutdown={searchQueryShutdown}
              setSearchQueryShutdown={setSearchQueryShutdown}
              currentGeneralLogs={currentGeneralLogs}
              filteredShutdown={filteredShutdown}
              totalPages={totalPages}
              currentPage={currentPage}
              setCurrentPage={setCurrentPage}
              shutdownLogs={shutdownLogs}
              setActiveTab={setActiveTab}
              highlightedLogId={highlightedLogId}
              setHighlight={setHighlight}
            />
          )}
        </div>
      </main>
    </div>
  );
}

export default App;