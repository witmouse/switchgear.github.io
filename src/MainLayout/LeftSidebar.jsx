import React from "react";

const LeftSidebar = ({ 
  currentView, 
  setCurrentView, 
  activeTab, 
  setActiveTab, 
  isLogMenuOpen, 
  setIsLogMenuOpen 
}) => {
  return (
    <div className="w-64 h-[calc(100vh-140px)] bg-gray-900 p-4 rounded-2xl border border-gray-800 flex flex-col gap-5 shrink-0 shadow-lg">
      {/* 로고 영역 */}
      <h2 
        className="text-lg font-black italic uppercase text-blue-500 cursor-pointer"
        onClick={() => setCurrentView('dashboard')}
      >
        SwitchGear
      </h2>

      {/* 내비게이션 영역 */}
      <nav className="space-y-4 overflow-y-auto scrollbar-hide">
        <div>
          <h3 
            onClick={() => setIsLogMenuOpen(!isLogMenuOpen)} 
            className="cursor-pointer text-gray-300 text-[12px] font-extrabold uppercase mb-3 flex justify-between items-center"
          >
            로그 <span>{isLogMenuOpen ? "▾" : "▸"}</span>
          </h3>
          
          {isLogMenuOpen && (
            <ul className="space-y-3 text-gray-400 font-medium text-[11px] pl-1">
              {/* 일반 로그 메뉴 */}
              <li 
                onClick={() => { setCurrentView("logs"); setActiveTab("general"); }} 
                className={`hover:text-white cursor-pointer flex items-center gap-2 ${
                  currentView === "logs" && activeTab === "general" ? "text-blue-400 font-black" : ""
                }`}
              >
                <span className="w-1 h-1 bg-blue-500 rounded-full"></span> 일반
              </li>
              
              {/* 차단 로그 메뉴 */}
              <li 
                onClick={() => { setCurrentView("logs"); setActiveTab("shutdown"); }} 
                className={`hover:text-white cursor-pointer flex items-center gap-2 ${
                  currentView === "logs" && activeTab === "shutdown" ? "text-red-500 font-black" : ""
                }`}
              >
                <span className="w-1 h-1 bg-red-500 rounded-full"></span> 차단
              </li>
            </ul>
          )}
        </div>
      </nav>
    </div>
  );
};

export default LeftSidebar;