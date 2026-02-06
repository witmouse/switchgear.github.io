import { create } from 'zustand'
import { supabase } from './supabaseClient'

const initialUnits = [
  { id: 'EHV', name: '고압배전반', type: 'HV', parent_id: null, status: 'Run', current_amp: 20, pd_level: 0, is_shedding: false },
  { id: 'LV', name: '저압배전반', type: 'LV', parent_id: 'unit_hv_01', status: 'Run', current_amp: 800, is_shedding: false },
  { id: 'MCC', name: 'MCC', type: 'MCC', parent_id: 'unit_lv_01', status: 'Run', current_amp: 50, temperature: 40, is_shedding: false },
  { id: 'DP', name: '분전반', type: 'DP', parent_id: 'unit_lv_01', status: 'Run', humidity: 40, is_shedding: false },
];

export const useStore = create((set, get) => ({
  isLoggedIn: false,
  logs: [],
  shutdownLogs: [],
  activeTab: 'general',
  updatedLogId: null,
  units: initialUnits,

  // ★ [추가] 현재 어떤 페이지(뷰)를 보여줄지 결정하는 상태입니다
  currentView: 'dashboard',
  updatedLogId: null,
  highlightedLogId: null,

  setIsLoggedIn: (val) => set({ isLoggedIn: val }),
  setActiveTab: (tab) => set({ activeTab: tab }),

  // ★ [추가] 페이지를 전환하는 함수입니다
  setCurrentView: (view) => set({ currentView: view }),
  setHighlight: (id) => {
    set({ highlightedLogId: id }); // 강조할 번호를 저장합니다.
    setTimeout(() => set({ highlightedLogId: null }), 1500); // 3초 뒤에 강조를 끕니다.
  },

  fetchInitialData: async () => {
    try {
      const { data: l } = await supabase.from('SG_logs').select('*').order('created_at', { ascending: false });
      const { data: s } = await supabase.from('SG_shutdownlogs').select('*').order('created_at', { ascending: false });
      set({ logs: l || [], shutdownLogs: s || [] });
    } catch (err) {
      console.error("데이터 로드 중 오류 발생:", err);
    }
  },

addLog: async (compID, temp, status) => {
    // 📍 수정: temp가 0인 경우는 '값이 있는 것'으로 간주합니다.
    if (!compID || temp === undefined || temp === null || temp === "") {
      alert("정보를 입력해 주세요!");
      return false;
    }
    
    try {
      const { error } = await supabase.from('SG_logs').insert([
        { 
          component_id: compID, 
          temperature: parseFloat(temp), 
          status: status 
        }
      ]);

      if (!error) {
        await get().fetchInitialData();
        return true;
      } else {
        console.error("제출 에러:", error.message);
        return false;
      }
    } catch (err) {
      console.error("시스템 오류:", err);
      return false;
    }
  },

  
  subscribeToAll: () => {
    const channel = supabase.channel('system-monitor')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'SG_logs' }, (payload) => {
        if (payload.eventType === 'UPDATE') {
          set((state) => ({
            logs: state.logs.map(log => log.id === payload.new.id ? payload.new : log),
            updatedLogId: payload.new.id
          }));
          setTimeout(() => {
            set({ updatedLogId: null });
          }, 2000);
        } else if (payload.eventType === 'INSERT') {
          set((state) => ({ logs: [payload.new, ...state.logs] }));
        }
      })
      .subscribe();
    return () => supabase.removeChannel(channel);
  },

  updateUnitData: (id, key, value) => {
    set((state) => ({
      units: state.units.map((unit) => unit.id === id ? { ...unit, [key]: value } : unit),
    }));
  },

 triggerTrip: async (targetId) => {
  console.log(`⚡ [시스템 신호] ${targetId} 차단 시퀀스 시작`);

  // 1. 해당 유닛의 상태를 'Trip'으로 변경 (내부 데이터 업데이트)
  set((state) => ({
    units: state.units.map((unit) => 
      unit.id === targetId ? { ...unit, status: 'Trip', current_amp: 0 } : unit
    ),
  }));

  // 2. [추가] 차단 로그 데이터베이스(Supabase)에 기록하기
  const { addLog, shutdownLogs } = get();
  await addLog(targetId, 0, 'Critical'); 

  // 3. 상위 차단기(Parent) 연쇄 차단 로직 (기존 로직 유지)
  const targetUnit = get().units.find((u) => u.id === targetId);
  if (targetUnit && targetUnit.parent_id) {
    console.log(`🔗 [연쇄 차단] 1.5초 후 상위 장비(${targetUnit.parent_id}) 차단 예정`);
    
    setTimeout(() => {
      set((state) => ({
        units: state.units.map((unit) => 
          unit.id === targetUnit.parent_id ? { ...unit, status: 'Trip', current_amp: 0 } : unit
        ),
      }));
      console.log(`🚨 [최종 차단] 상위 장비 ${targetUnit.parent_id}가 차단되었습니다.`);
    }, 1500);
  }
},

  togglePeakControl: (isActive) => {
    const nonEssentialTypes = ['MCC', 'DP'];
    set((state) => ({
      units: state.units.map((unit) => nonEssentialTypes.includes(unit.type) ? { ...unit, is_shedding: isActive } : unit),
    }));
  },

  resetAll: () => set({ units: initialUnits, updatedLogId: null }),
}));