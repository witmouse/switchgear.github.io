import { useEffect, useState } from 'react';
import Viewer3D from './Viewer3D';
import { useStore } from './useStore';

// [컴포넌트 추가] 3D 화면 위에 띄울 리모컨이에요
const DevControlPanel = () => {
  const { triggerTrip, togglePeakControl, resetAll } = useStore();

  return (
    <div className="absolute top-4 right-4 z-20 w-56 bg-gray-900/80 backdrop-blur-md border border-gray-700 rounded-xl shadow-2xl overflow-hidden pointer-events-auto">
      <div className="bg-gray-800/50 px-3 py-1.5 border-b border-gray-700 flex justify-between items-center">
        <span className="text-[9px] font-black text-blue-400 uppercase tracking-tighter">Simulation Remote</span>
        <div className="flex gap-1">
          <div className="w-1.5 h-1.5 rounded-full bg-red-500/50"></div>
          <div className="w-1.5 h-1.5 rounded-full bg-green-500/50"></div>
        </div>
      </div>
      <div className="p-3 space-y-3">
        <div>
          <p className="text-[8px] text-gray-500 mb-1.5 uppercase font-bold">Emergency Test</p>
          <button 
            onClick={() => triggerTrip('unit_mcc_01')}
            className="w-full py-1.5 bg-red-600/20 border border-red-500/40 text-red-500 text-[10px] font-bold rounded hover:bg-red-600 hover:text-white transition-all"
          >
            TRIGGER MCC TRIP
          </button>
        </div>
        <div>
          <p className="text-[8px] text-gray-500 mb-1.5 uppercase font-bold">Peak Control</p>
          <div className="grid grid-cols-2 gap-1.5">
            <button onClick={() => togglePeakControl(true)} className="py-1.5 bg-blue-600/20 border border-blue-500/40 text-blue-400 text-[9px] font-bold rounded uppercase font-sans">ON</button>
            <button onClick={() => togglePeakControl(false)} className="py-1.5 bg-gray-800 border border-gray-700 text-gray-400 text-[9px] font-bold rounded uppercase font-sans">OFF</button>
          </div>
        </div>
        <button onClick={resetAll} className="w-full text-[8px] text-gray-600 hover:text-gray-400 transition-colors pt-1">
          [ RESET SYSTEM ]
        </button>
      </div>
    </div>
  );
};

function App() {
  const { 
    isLoggedIn, setIsLoggedIn, logs, shutdownLogs, 
    fetchInitialData, subscribeToAll, 
    activeTab, setActiveTab, addLog,
    updatedLogId 
  } = useStore();

  const [compID, setCompID] = useState('');
  const [temp, setTemp] = useState('');
  const [status, setStatus] = useState('Normal');
  const [idInput, setIdInput] = useState('');
  const [pwInput, setPwInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [searchQueryShutdown, setSearchQueryShutdown] = useState('');
  const [isDeviceMenuOpen, setIsDeviceMenuOpen] = useState(true);

  const handleRegister = async () => {
    const success = await addLog(compID, temp, status);
    if (success) {
      setCompID('');
      setTemp('');
      alert("데이터가 실시간으로 등록되었습니다! ⚡");
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchInitialData();
      const unsubscribe = subscribeToAll();
      return () => unsubscribe();
    }
  }, [isLoggedIn, fetchInitialData, subscribeToAll]);

  const handleLogin = () => {
    if (idInput === 'sg' && pwInput === '123') setIsLoggedIn(true);
    else alert('정보가 틀렸습니다.');
  };

  const stats = {
    normal: (logs || []).filter(l => l.status === 'Normal').length,
    warning: (logs || []).filter(l => l.status === 'Warning').length,
    critical: (logs || []).filter(l => l.status === 'Critical').length,
    shutdown: (shutdownLogs || []).length
  };

  const filteredGeneral = (logs || []).filter(l => l.component_id?.toLowerCase().includes(searchQuery.toLowerCase()));
  const filteredShutdown = (shutdownLogs || []).filter(l => l.component_id?.toLowerCase().includes(searchQueryShutdown.toLowerCase()));

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white p-10 font-sans text-center">
        <div className="bg-gray-900 border border-gray-800 p-10 rounded-2xl shadow-2xl w-full max-w-sm">
          <h1 className="text-2xl font-black mb-8 tracking-widest text-blue-500 italic">SWITCHGEAR</h1>
          <div className="space-y-4">
            <input type="text" placeholder="ID" className="w-full bg-black border border-gray-700 p-3 rounded-lg outline-none" value={idInput} onChange={(e) => setIdInput(e.target.value)} />
            <input type="password" placeholder="PASSWORD" className="w-full bg-black border border-gray-700 p-3 rounded-lg outline-none" value={pwInput} onChange={(e) => setPwInput(e.target.value)} />
            <button onClick={handleLogin} className="w-full bg-blue-600 py-3 rounded-lg font-bold">ACCESS SYSTEM</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center min-h-screen bg-black text-white p-6 font-sans text-sm">
      <header className="w-full max-w-[1600px] flex justify-between items-center mb-6 border-b border-gray-800 pb-4 text-gray-400 font-bold uppercase">
        <div>SYSTEM ONLINE: SBT GLOBAL</div>
        <button onClick={() => setIsLoggedIn(false)} className="text-[10px] px-3 py-1 bg-gray-900 border border-gray-700 rounded hover:bg-red-900 font-sans">LOGOUT</button>
      </header>

      <div className="w-full max-w-[1600px] grid grid-cols-4 gap-4 mb-6 text-center">
        <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-xl"><p className="text-[9px] text-gray-500 uppercase">Normal</p><p className="text-xl font-black text-green-500">{stats.normal}</p></div>
        <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-xl"><p className="text-[9px] text-gray-500 uppercase">Warning</p><p className="text-xl font-black text-yellow-500">{stats.warning}</p></div>
        <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-xl"><p className="text-[9px] text-gray-500 uppercase">Critical</p><p className="text-xl font-black text-red-500">{stats.critical}</p></div>
        <div className="bg-gray-900/50 border border-gray-800 p-4 rounded-xl border-red-500/30"><p className="text-[9px] text-red-500 uppercase animate-pulse">Shutdown</p><p className="text-xl font-black text-red-600">{stats.shutdown}</p></div>
      </div>

      <main className="w-full max-w-[1600px] grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
        <div className="lg:col-span-1 h-[500px] bg-gray-900 p-6 rounded-2xl border border-gray-800">
          <h2 className="text-2xl font-black mb-10 italic uppercase">SwitchGear</h2>
          <nav>
            <h3 onClick={() => setIsDeviceMenuOpen(!isDeviceMenuOpen)} className="cursor-pointer text-gray-500 text-[10px] font-bold uppercase mb-4 flex justify-between">장비 열람 <span>{isDeviceMenuOpen ? '▾' : '▸'}</span></h3>
            {isDeviceMenuOpen && <ul className="space-y-2 text-gray-400 font-medium">{['EHV', 'LV', 'MCC', 'DB'].map(i => <li key={i} className="hover:text-blue-400 cursor-pointer">• {i}</li>)}</ul>}
          </nav>
        </div>

        {/* 3D 뷰어 + 컨트롤 패널 영역 */}
        <div className="lg:col-span-2 h-[500px] bg-gray-900/50 rounded-2xl border border-gray-800 relative overflow-hidden">
          <DevControlPanel />
          <Viewer3D />
        </div>
        
        <div className="lg:col-span-1 h-[500px] bg-gray-900 p-6 rounded-2xl border border-gray-800 flex flex-col justify-center gap-5">
          <h3 className="text-blue-400 font-bold uppercase">기록 등록</h3>
          <input className="bg-black border border-gray-700 p-3 rounded-lg outline-none" placeholder="장비 ID" value={compID} onChange={(e) => setCompID(e.target.value)} />
          <input type="number" className="bg-black border border-gray-700 p-3 rounded-lg outline-none" placeholder="온도" value={temp} onChange={(e) => setTemp(e.target.value)} />
          <select className="bg-black border border-gray-700 p-3 rounded-lg outline-none" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="Normal">NORMAL</option>
            <option value="Warning">WARNING</option>
            <option value="Critical">CRITICAL</option>
          </select>
          <button onClick={handleRegister} className="bg-blue-600 py-4 rounded-xl font-bold hover:bg-blue-700 transition-all active:scale-95 font-sans">SUBMIT LOG</button>
        </div>
      </main>

      <div className="w-full max-w-[1600px] space-y-4">
        <div className="flex justify-between items-center">
          <div className="flex gap-2 bg-gray-900 p-1 rounded-lg border border-gray-800">
            <button onClick={() => setActiveTab('general')} className={`px-6 py-2 rounded-md text-[10px] font-bold ${activeTab === 'general' ? 'bg-blue-600 text-white' : 'text-gray-500'}`}>일반 로그</button>
            <button onClick={() => setActiveTab('shutdown')} className={`px-6 py-2 rounded-md text-[10px] font-bold ${activeTab === 'shutdown' ? 'bg-red-600 text-white' : 'text-gray-500'}`}>차단 로그</button>
          </div>
          <input type="text" placeholder="검색..." className="bg-gray-900 border border-gray-800 p-2 rounded-lg text-xs w-48 text-gray-300 outline-none" 
            value={activeTab === 'general' ? searchQuery : searchQueryShutdown}
            onChange={(e) => activeTab === 'general' ? setSearchQuery(e.target.value) : setSearchQueryShutdown(e.target.value)} 
          />
        </div>
        <div className="bg-gray-900 border border-gray-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="h-64 overflow-y-auto scrollbar-hide">
            <table className="w-full text-xs text-center">
              <thead className={`sticky top-0 z-10 text-[9px] uppercase font-black ${activeTab === 'general' ? 'bg-black text-gray-500' : 'bg-red-950 text-red-400'}`}>
                <tr>
                  <th className="p-4">Log ID</th>
                  <th className="p-4">발생시간</th>
                  <th className="p-4">부품명</th>
                  <th className="p-4">{activeTab === 'general' ? '온도' : '차단 원인'}</th>
                  <th className="p-4">상태</th>
                  <th className="p-4">{activeTab === 'general' ? '셧다운 여부' : '시스템 복구'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {(activeTab === 'general' ? filteredGeneral : filteredShutdown).map(log => (
                  <tr key={log.id} className="hover:bg-white/[0.02]">
                    <td className="p-4 text-gray-600">#{log.id}</td>
                    <td className="p-4 text-gray-500">{new Date(log.created_at).toLocaleString()}</td>
                    <td className="p-4 font-bold text-blue-400">{log.component_id}</td>
                    <td className="p-4 font-black">
                      {activeTab === 'general' ? `${log.temperature}°C` : (log.reason || 'S-TRIP')}
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-1 rounded text-[10px] font-bold border ${
                        log.status === 'Critical' || activeTab === 'shutdown' 
                          ? 'bg-red-900/30 text-red-500 border-red-500/50' 
                          : log.status === 'Warning'
                            ? 'bg-yellow-900/30 text-yellow-500 border-yellow-500/50'
                            : 'bg-green-900/30 text-green-500 border-green-500/50'
                      }`}>
                        {log.status}
                      </span>
                    </td>
                    <td className="p-4">
                      {activeTab === 'general' ? (
                        (log.is_shutdown === true || String(log.is_shutdown).toUpperCase() === 'TRUE') ? (
                          <div className="flex items-center justify-center gap-1.5 text-red-500 font-bold">
                            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                            <span>(ON)</span>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center gap-1.5 text-gray-600">
                            <span className="w-2 h-2 bg-gray-600 rounded-full"></span>
                            <span>(OFF)</span>
                          </div>
                        )
                      ) : (
                        <span className="text-red-600 font-black italic uppercase">TRIPPED</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;