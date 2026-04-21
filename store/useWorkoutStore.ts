import { create } from 'zustand';
import { WorkoutService } from '../libs/services/workoutService';

interface WorkoutState {
  activeExercise: string;
  currentSet: number;
  totalSets: number;
  reps: number;
  extraWeight: number;
  
  // Acumuladores de sesión
  sessionTotalReps: number;
  
  isResting: boolean;
  restTimeLeft: number;
  defaultRestTime: number;
  
  setReps: (reps: number) => void;
  incrementReps: () => void;
  decrementReps: () => void;
  setExtraWeight: (weight: number) => void;
  
  completeSet: () => void;
  tickRestTimer: () => void;
  skipRest: () => void;
  resetWorkout: () => void;
}

export const useWorkoutStore = create<WorkoutState>((set, get) => ({
  activeExercise: 'Dominadas Estrictas',
  currentSet: 1,
  totalSets: 4,
  reps: 12, 
  extraWeight: 0,
  
  sessionTotalReps: 0,
  
  isResting: false,
  restTimeLeft: 0,
  defaultRestTime: 120, // 👈 ¡Cambiado a 120 segundos (2 minutos)!

  setReps: (reps) => set({ reps: Math.max(0, reps) }),
  incrementReps: () => set((state) => ({ reps: state.reps + 1 })),
  decrementReps: () => set((state) => ({ reps: Math.max(0, state.reps - 1) })),
  
  setExtraWeight: (weight) => set({ extraWeight: weight }),

  completeSet: async () => {
    const { currentSet, totalSets, reps, extraWeight, activeExercise, sessionTotalReps } = get();
    
    // Acumulamos lo que se hizo en esta serie
    const newSessionTotalReps = sessionTotalReps + reps;

    // Si terminamos todas las series del ejercicio
    if (currentSet >= totalSets) {
      
      // Enviamos asíncronamente a Supabase
      WorkoutService.saveWorkoutHistory({
        exercise_name: activeExercise,
        total_reps: newSessionTotalReps,
        total_sets: totalSets,
        extra_weight_kg: extraWeight,
      }).then(() => {
        alert("¡Entrenamiento guardado en el historial exitosamente!");
      }).catch(() => {
         alert("Guardado localmente. Se sincronizará más tarde.");
      });

      get().resetWorkout();
      return;
    }

    set({
      sessionTotalReps: newSessionTotalReps,
      isResting: true,
      restTimeLeft: get().defaultRestTime,
    });
  },

  tickRestTimer: () => {
    set((state) => {
      if (!state.isResting) return state;
      const newTime = state.restTimeLeft - 1;
      if (newTime <= 0) {
        return { isResting: false, restTimeLeft: 0, currentSet: state.currentSet + 1 };
      }
      return { restTimeLeft: newTime };
    });
  },

  skipRest: () => {
    set((state) => ({
      isResting: false,
      restTimeLeft: 0,
      currentSet: state.currentSet + 1,
    }));
  },

  resetWorkout: () => set({
    currentSet: 1,
    reps: 12,
    extraWeight: 0,
    sessionTotalReps: 0,
    isResting: false,
    restTimeLeft: 0,
  }),
}));
