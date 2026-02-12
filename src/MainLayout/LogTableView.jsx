import React from "react";

const LogTableView = ({ 
  activeTab, 
  searchQuery, 
  setSearchQuery, 
  searchQueryShutdown, 
  setSearchQueryShutdown,
  currentGeneralLogs,
  filteredShutdown,
  totalPages,
  currentPage,
  setCurrentPage,
  shutdownLogs,
  setActiveTab,
  setHighlight,
  highlightedLogId
}) => {
  
  // 내부 컴포넌트 1: 일반 로그 테이블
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
                <span className={`px-2 py-1 rounded text-[10px] font-bold border ${
                  log.status === "Critical" ? "bg-red-900/30 text-red-500 border-red-500/50" : 
                  log.status === "Warning" ? "bg-yellow-900/30 text-yellow-500 border-yellow-500/50" : 
                  "bg-green-900/30 text-green-500 border-green-500/50"
                }`}>{log.status}</span>
              </td>
              <td className="p-4 text-[11px]">
                <div className="flex items-center justify-center gap-2">
                  {log.is_shutdown ? (
                    <div className="flex items-center gap-2 cursor-pointer hover:scale-110 transition-transform" 
                         onClick={() => { 
                           setActiveTab("shutdown"); 
                           const 관련 = shutdownLogs.find((s) => s.component_id === log.component_id); 
                           if (관련) setHighlight(관련.id); 
                         }}>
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

      {/* 페이지네이션 UI */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-8 pb-4">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button 
              key={pageNum} 
              onClick={() => setCurrentPage(pageNum)} 
              className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${
                currentPage === pageNum ? 'bg-blue-600 text-white shadow-[0_0_12px_rgba(37,99,235,0.4)] border border-blue-400/50' : 
                'bg-gray-800 text-gray-500 border border-gray-700 hover:bg-gray-700 hover:text-gray-300'
              }`}
            >
              {pageNum}
            </button>
          ))}
        </div>
      )}
    </div>
  );

  // 내부 컴포넌트 2: 차단 로그 테이블
  const ShutdownLogTable = (
    <table className="w-full text-sm text-center">
      <thead className="text-[12px] uppercase font-black border-b border-gray-800 text-gray-400">
        <tr><th className="p-4">기록 번호</th><th className="p-4">참조 번호</th><th className="p-4">발생 시간</th><th className="p-4">부품명</th><th className="p-4">동작 유형</th><th className="p-4">담당자</th></tr>
      </thead>
      <tbody className="divide-y divide-gray-800">
        {filteredShutdown.map((log) => (
         <tr key={log.id}className={`border-b border-gray-800/50 transition-all duration-1000 ${
      highlightedLogId === log.id 
        ? "bg-red-500/30 shadow-[inset_0_0_20px_rgba(239,68,68,0.5)] animate-pulse" 
        : "hover:bg-gray-800/30"
    }`}
  >
    <td className="p-4 font-mono text-red-400 font-bold">{log.component_id}</td>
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

  return (
    <div className="col-span-12 bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden shadow-2xl p-6 min-h-[600px] flex flex-col">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-black uppercase text-blue-500">
          {activeTab === "general" ? "General Activity Logs" : "System Shutdown Logs"}
        </h2>
        <input 
          type="text" 
          placeholder="장비 ID 검색..." 
          className="bg-black border border-gray-700 p-2.5 rounded-lg text-xs w-64 text-gray-300 outline-none focus:border-blue-500 transition-all" 
          value={activeTab === "general" ? searchQuery : searchQueryShutdown} 
          onChange={(e) => { 
            const val = e.target.value; 
            if (activeTab === "general") setSearchQuery(val); 
            else setSearchQueryShutdown(val);  
          }} 
        />
      </div>
      <div className="overflow-x-auto flex-1">
        {activeTab === "general" ? GeneralLogTable : ShutdownLogTable}
      </div>
    </div>
  );
};

export default LogTableView;