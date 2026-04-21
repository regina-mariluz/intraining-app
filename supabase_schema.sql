-- ==========================================
-- SCRIPT DE CREACIÓN DE TABLAS - SUPABASE
-- Pégalo en el "SQL Editor" de tu proyecto
-- ==========================================

-- 1. Historico de Entrenamientos (El núcleo de tu progreso local-nube)
CREATE TABLE IF NOT EXISTS public.workout_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id TEXT NOT NULL, -- Puede ser un token de móvil o auth ID
    routine_id UUID NULL,
    exercise_name TEXT NOT NULL,
    total_reps INTEGER NOT NULL DEFAULT 0,
    total_sets INTEGER NOT NULL DEFAULT 0,
    extra_weight_kg INTEGER NOT NULL DEFAULT 0,
    completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Rutinas Pre-fabricadas (Tu Biblioteca)
CREATE TABLE IF NOT EXISTS public.routines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    category TEXT NOT NULL, -- Empuje, Tirón, Piernas, Movilidad
    duration_minutes INTEGER NOT NULL DEFAULT 45,
    difficulty TEXT NOT NULL DEFAULT 'Intermedio',
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Perfiles 
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY, -- Debería enlazar auth.users
    username TEXT,
    experience_level TEXT DEFAULT 'Principiante',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insertar rutina de prueba en Biblioteca
INSERT INTO public.routines (title, description, category, duration_minutes, difficulty, image_url)
VALUES (
    'Fundamentos de Empuje', 'Domina la mecánica de los movimientos de empuje horizontal y vertical.', 'Empuje', 45, 'Principiante', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUisEtIBRBELJroHj33D04xuIZaVTN8Nh2x17ChLMiYjFREFECh92i63Z6KCVn3jLN0eZ4Yk70ZllQdNvH97yHGwlGC7gEJ3WITO9fyZufh0yg1SbIppl7rtgP-095laK4Q05BRXZ7BVb0C45lK_4UOmp2tmGVmgqXppJyhRz4aKR1jq0D9geNhh38kKu6dwbZwLYDrC8uihgDeOFo4IKyDXqoz7UqTxxZeDHl2uI7p1dp3iMrq-fDGFwFg_7aQ230NP3lXcBF95sf'
);
