import { create } from "zustand"

export const useLayoutStore = create((set, get) => ({
  placedObjects: [
    {
      id: "unit-1", type: "HV", position: [-2, 1, 0], rotation: [0, 0, 0],
      info: { name: "test1", voltage: "test1", status: "Running" }
    },
    {
      id: "unit-2", type: "LV", position: [-0.5, 1, 0], rotation: [0, 0, 0],
      info: { name: "test2", voltage: "test2", status: "Running" }
    },
    {
      id: "unit-3", type: "MCC", position: [1, 1, 0], rotation: [0, 0, 0],
      info: { name: "test3", voltage: "test3", status: "Running" }
    },
    {
      id: "unit-4", type: "DP", position: [2.5, 1, 0], rotation: [0, 0, 0],
      info: { name: "test4", voltage: "test4", status: "Running" }
    }
  ],
  selectedId: null,
  selecteObject: (id) => set({ selectedId }),
  updatePosition: (id, newPosition) =>
    set((state) => ({
      placedObjects: state.placedObjects.map((obj) =>
        obj.id === id ? { ...obj, position: newPosition } : obj),
    })),

  getSelectedData: () => {
    const state = get();
    return state.placedObjects.find((obj) => obj.id === state.selectedId);
  }
}));