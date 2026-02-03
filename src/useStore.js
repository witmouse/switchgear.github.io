import { create } from 'zustand'
import { supabase } from './supabaseClient'

// 시뮬레이션용 초기 유닛 데이터 정의에요
const initialUnits = [
  { id: 'unit_hv_01', name: '고압배전반', type: 'HV', parent_id: null, status: 'Run', current_amp: 20, pd_level: 0, is_shedding: false },
  { id: 'unit_lv_01', name: '저압배전반', type: 'LV', parent_id: 'unit_hv_01', status: 'Run', current_amp: 800, is_shedding: false },
  { id: 'unit_mcc_01', name: 'MCC', type: 'MCC', parent_id: 'unit_lv_01', status: 'Run', current_amp: 50, temperature: 40, is_shedding: false },
  { id: 'unit_dp_01', name: '분전반', type: 'DP', parent_id: 'unit_lv_01', status: 'Run', humidity: 40, is_shedding: false },
];

export const useStore = create((set, get) => ({
  // 1. 기존 상태 (로그인 및 실시간 로그)
  isLoggedIn: false,
  logs: [],
  shutdownLogs: [],
  activeTab: 'general',
  updatedLogId: null,

  // 2. 시뮬레이션 상태 추가
  units: initialUnits,

  // [액션] 기본 설정 관련
  setIsLoggedIn: (val) => set({ isLoggedIn: val }),
  setActiveTab: (tab) => set({ activeTab: tab }),

  // [액션] Supabase 데이터 로드 (원본 로직)
  fetchInitialData: async () => {
    try {
      const { data: l } = await supabase.from('SG_logs').select('*').order('created_at', { ascending: false });
      const { data: s } = await supabase.from('SG_shutdownlogs').select('*').order('created_at', { ascending: false });
      set({ logs: l || [], shutdownLogs: s || [] });
    } catch (err) {
      console.error("데이터 로드 중 오류 발생:", err);
    }
  },

  // [액션] 로그 등록 및 즉시 갱신 (원본 로직)
  addLog: async (compID, temp, status) => {
    if (!compID || !temp) {
      alert("정보를 입력해 주세요!");
      return false;
    }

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
  },

  // [액션] 실시간 구독 (원본 로직)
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

  // =================================================================
  // 3. 시뮬레이션 액션들 (새로 합쳐진 기능)
  // =================================================================
  
  // 개별 장비 데이터 수동 업데이트
  updateUnitData: (id, key, value) => {
    set((state) => ({
      units: state.units.map((unit) =>
        unit.id === id ? { ...unit, [key]: value } : unit
      ),
    }));
  },

  // [핵심] 스마트 트리핑 시나리오
  triggerTrip: (targetId) => {
    // 1단계: 타겟 장비 차단
    set((state) => ({
      units: state.units.map((unit) =>
        unit.id === targetId ? { ...unit, status: 'Trip', current_amp: 0 } : unit
      ),
    }));

    const targetUnit = get().units.find((u) => u.id === targetId);
    if (targetUnit && targetUnit.parent_id) {
      console.log(`⚠️ ${targetUnit.name} 차단됨! 1.5초 후 상위 계통 보호 동작...`);

      // 2단계: 1.5초 후 부모 장비 연쇄 차단
      setTimeout(() => {
        set((state) => ({
          units: state.units.map((unit) =>
            unit.id === targetUnit.parent_id
              ? { ...unit, status: 'Trip', current_amp: 0 }
              : unit
          ),
        }));
        console.log(`🚨 연쇄 차단 완료: 상위 계통 차단됨.`);
      }, 1500);
    }
  },

  // 피크 전력 제어 모드 (일괄 변경)
  togglePeakControl: (isActive) => {
    console.log(`⚡ 피크 제어 모드: ${isActive ? 'ON' : 'OFF'}`);
    const nonEssentialTypes = ['MCC', 'DP'];

    set((state) => ({
      units: state.units.map((unit) =>
        nonEssentialTypes.includes(unit.type)
          ? { ...unit, is_shedding: isActive }
          : unit
      ),
    }));
  },

  // 시스템 초기화
  resetAll: () => set({ 
    units: initialUnits,
    updatedLogId: null 
  }),
}));