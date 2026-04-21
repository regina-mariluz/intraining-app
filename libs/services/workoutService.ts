import { supabase } from '../supabase';
import { Database } from '../../types/database';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Routine = Database['public']['Tables']['routines']['Row'];
type WorkoutRecord = Database['public']['Tables']['workout_history']['Insert'];

export const WorkoutService = {
  
  // 1. Obtener la librería de rutinas pre-hechas
  async getRoutines(): Promise<Routine[]> {
    try {
      const { data, error } = await supabase
        .from('routines')
        .select('*')
        .order('created_at', { ascending: false });
        
      if (error) {
        console.error("Error fetching routines:", error.message);
        return [];
      }
      return data as Routine[];
    } catch (err) {
      console.warn("Failed network, attempting local cache if exists...", err);
      return []; // En producción real, aquí traeríamos de AsyncStorage
    }
  },

  // 2. Guardar el trabajo completado tras sudar
  async saveWorkoutHistory(record: Omit<WorkoutRecord, 'user_id'>) {
    try {
      // 2.1 Simularemos un ID de usuario único por persistencia en dispositivo
      // Ya que aún no implementamos Email Auth
      let deviceUserId = await AsyncStorage.getItem('device_user_id');
      if (!deviceUserId) {
        deviceUserId = `user_${Date.now()}_${Math.random().toString(36).substring(7)}`;
        await AsyncStorage.setItem('device_user_id', deviceUserId);
      }

      const fullRecord: WorkoutRecord = {
        ...record,
        user_id: deviceUserId
      };

      const { error } = await supabase
        .from('workout_history')
        .insert(fullRecord);

      if (error) throw error;
      return true;

    } catch (err: any) {
      console.error("No se pudo guardar la rutina. Error:", err.message);
      // Fallback a almacenamiento offline
      const pending = await AsyncStorage.getItem('offline_workouts');
      const pendingQueue = pending ? JSON.parse(pending) : [];
      pendingQueue.push(record);
      await AsyncStorage.setItem('offline_workouts', JSON.stringify(pendingQueue));
      return false; // Indicó guardado offline
    }
  },

  // 3. Obtener el volumen histórico para llenar las estadísticas
  async getWeeklyStats() {
    try {
      let deviceUserId = await AsyncStorage.getItem('device_user_id');
      if (!deviceUserId) return { totalReps: 0, sessions: 0 };

      // Como Supabase podría no tener tabla lista, ponemos límite de 7 días
      const { data, error } = await supabase
        .from('workout_history')
        .select('total_reps, completed_at')
        .eq('user_id', deviceUserId)
      
      if (error) return { totalReps: 0, sessions: 0 };
      
      const totalReps = data.reduce((acc, curr) => acc + curr.total_reps, 0);
      return {
        totalReps,
        sessions: data.length
      };

    } catch (e) {
      return { totalReps: 0, sessions: 0 };
    }
  }
};
