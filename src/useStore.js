import { create } from 'zustand'
import { supabase } from './supabaseClient'

export const useStore = create((set, get) => ({
  isLoggedIn: false,
  logs: [],
  shutdownLogs: [],
  activeTab: 'general',
  updatedLogId: null,

  setIsLoggedIn: (val) => set({ isLoggedIn: val }),
  setActiveTab: (tab) => set({ activeTab: tab }),

  fetchInitialData: async () => {
    try {
      const { data: l } = await supabase.from('SG_logs').select('*').order('created_at', { ascending: false });
      const { data: s } = await supabase.from('SG_shutdownlogs').select('*').order('created_at', { ascending: false });
      set({ logs: l || [], shutdownLogs: s || [] });
    } catch (err) {
      console.error("데이터 로드 중 오류 발생:", err);
    }
  },

  // ★ 여기에 1단계를 넣었습니다! ★
  addLog: async (compID, temp, status) => {
    // 1. 데이터가 비어있으면 중단
    if (!compID || !temp) {
      alert("정보를 입력해 주세요!");
      return false;
    }

    // 2. Supabase에 데이터 전송 (Submit)
    const { error } = await supabase.from('SG_logs').insert([
      { 
        component_id: compID, 
        temperature: parseFloat(temp), 
        status: status 
      }
    ]);

    if (!error) {
      // 3. 제출 성공 시, 즉시 최신 데이터를 다시 불러와서 화면 갱신!
      await get().fetchInitialData(); 
      return true; 
    } else {
      console.error("제출 에러:", error.message);
      return false;
    }
  },

// useStore.js 내부 수정
subscribeToAll: () => {
  const channel = supabase.channel('system-monitor')
    .on('postgres_changes', { event: '*', schema: 'public', table: 'SG_logs' }, (payload) => {
      
      if (payload.eventType === 'UPDATE') {
        // 1. 일단 바뀐 데이터를 반영하고, 번호를 기록합니다.
        set((state) => ({
          logs: state.logs.map(log => log.id === payload.new.id ? payload.new : log),
          updatedLogId: payload.new.id // "얘가 주인공이야!"
        }));

        // 2. ★ [중요] 2초 뒤에 주인공 번호를 지워버립니다. ★
        setTimeout(() => {
          set({ updatedLogId: null }); // "이제 주인공 아니야, 꺼도 돼."
        }, 2000);
      }
      
      else if (payload.eventType === 'INSERT') {
        set((state) => ({ logs: [payload.new, ...state.logs] }));
      }
    })
    .subscribe();

  return () => supabase.removeChannel(channel);
}
}));