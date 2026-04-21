export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string; // UUID referenciando Auth
          username: string;
          experience_level: string;
          created_at: string;
        };
        Insert: { id?: string; username: string; experience_level?: string };
        Update: { username?: string; experience_level?: string };
      };
      routines: {
        Row: {
          id: string;
          title: string;
          description: string;
          category: string; // Empuje, Tirón, etc.
          duration_minutes: number;
          difficulty: string;
          image_url: string;
          created_at: string;
        };
      };
      workout_history: {
        Row: {
          id: string;
          user_id: string;
          routine_id: string | null;
          exercise_name: string;
          total_reps: number;
          total_sets: number;
          extra_weight_kg: number;
          completed_at: string;
        };
        Insert: {
          user_id: string;
          routine_id?: string | null;
          exercise_name: string;
          total_reps: number;
          total_sets: number;
          extra_weight_kg?: number;
        };
      };
    };
  };
}
