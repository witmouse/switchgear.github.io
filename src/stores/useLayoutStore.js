import { create } from "zustand"

export const useLayoutStore = create((set, get) => ({
  placedObjects: [
    {
      id: "unit-1", type: "HV", position: [-2, 0, -1], rotation: [0, 0, 0],
      isOpen: false,
      info: { name: "test1", voltage: "test1", status: "Running" }
    },
    {
      id: "unit-2", type: "LV", position: [0, 0, -1], rotation: [0, 0, 0],
      isOpen: false,
      info: { name: "test2", voltage: "test2", status: "Running" }
    },
    {
      id: "unit-3", type: "MCC", position: [1.5, 0, 0], rotation: [0, 0, 0],
      isOpen: false,
      info: { name: "test3", voltage: "test3", status: "Running" }
    },
    {
      id: "unit-4", type: "DP", position: [2.7, 0, 0.1], rotation: [0, 0, 0],
      isOpen: false,
      info: { name: "test4", voltage: "test4", status: "Running" }
    }
  ],
  selectedId: null,
  selectObject: (id) => set({ selectedId: id }),

  transformMode: 'translate',
  setTransformMode: (mode) => set({ transformMode: mode }),

  setDoorState: (id, isOpen) =>
    set((state) => ({
      placedObjects: state.placedObjects.map((obj) =>
        obj.id === id ? { ...obj, isOpen: isOpen } : obj),
    })),

  updateTransform: (id, newPosition, newRotation) =>
    set((state) => ({
      placedObjects: state.placedObjects.map((obj) =>
        obj.id === id ? { ...obj, position: newPosition, rotation: newRotation } : obj),
    })),

  getSelectedData: () => {
    const state = get();
    return state.placedObjects.find((obj) => obj.id === state.selectedId);
  }
}));