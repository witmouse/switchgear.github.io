import { create } from "zustand";

export const useStore = create((set, get) => ({
  // 1. 로그인 상태
  isLoggedIn: false,
  setIsLoggedIn: (status) => set({ isLoggedIn: status }),

  // 2. 탭 및 UI 상태
  activeTab: "general", // 'general' or 'shutdown'
  setActiveTab: (tab) => set({ activeTab: tab }),
  updatedLogId: null,

  // 3. 로그 데이터 (초기 더미 데이터)
  logs: [],
  shutdownLogs: [],

  // 4. 초기 데이터 불러오기 (Mocking)
  fetchInitialData: () => {
    set({
      logs: [
        { id: 101, created_at: new Date().toISOString(), component_id: "MCC-01", temperature: 45, status: "Normal", is_shutdown: false },
        { id: 102, created_at: new Date().toISOString(), component_id: "HV-02", temperature: 82, status: "Warning", is_shutdown: false },
        { id: 103, created_at: new Date().toISOString(), component_id: "LV-03", temperature: 95, status: "Critical", is_shutdown: true },
      ],
      shutdownLogs: [
        { id: 901, created_at: new Date().toISOString(), component_id: "LV-03", reason: "Overheating", status: "Critical" }
      ]
    });
  },

  // 5. 실시간 구독 (Mocking - 실제로는 Supabase 등을 연결)
  subscribeToAll: () => {
    console.log("Subscribed to realtime updates...");
    return () => console.log("Unsubscribed"); // cleanup function
  },

  // 6. 로그 추가 기능
  addLog: async (compID, temp, status) => {
    const newLog = {
      id: Math.floor(Math.random() * 10000),
      created_at: new Date().toISOString(),
      component_id: compID,
      temperature: temp,
      status: status,
      is_shutdown: status === "Critical" // Critical이면 셧다운으로 가정
    };

    set((state) => ({
      logs: [newLog, ...state.logs],
      // Critical이면 셧다운 로그에도 추가
      shutdownLogs: status === "Critical"
        ? [{ ...newLog, reason: "Manual Entry" }, ...state.shutdownLogs]
        : state.shutdownLogs
    }));

    return true; // 성공 반환
  },
}));