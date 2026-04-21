# 📜 Directives del Proyecto: Intraining App

## 1. Visión y Enfoque de Entrenamiento
* [cite_start]**Enfoque de Calistenia:** La aplicación debe centrarse exclusivamente en ejercicios de peso corporal y calistenia[cite: 15, 59, 63].
* [cite_start]**No requiere pesas:** El sistema debe priorizar el seguimiento sin carga, aunque debe permitir peso adicional de forma opcional (ej. para mancuernas futuras)[cite: 15, 16].
* [cite_start]**Registro Incremental:** Utilizar botones de suma/resta para registrar series y repeticiones en lugar de escritura manual[cite: 4, 6].
* [cite_start]**Persistencia de Datos:** Los números registrados en una serie deben mantenerse automáticamente para las series posteriores del mismo ejercicio, a menos que el usuario los incremente[cite: 8].
* [cite_start]**Enfoque de Progreso:** El seguimiento principal debe basarse en la consistencia, frecuencia de entrenamiento y mediciones corporales[cite: 61, 62, 63].

## 2. Stack Tecnológico (Estándares 2026)
* **Framework:** React Native con **Expo Router** para navegación basada en archivos.
* **Estilos:** **NativeWind v4** (Tailwind CSS) para una UI rápida y escalable.
* **Estado Global:** **Zustand** para gestionar la sesión de entrenamiento activa.
* **Base de Datos:** **Supabase** para el almacenamiento de datos, autenticación y gestión de fotos de progreso.
* **Almacenamiento Local:** **AsyncStorage** para compatibilidad con Expo Go (fase inicial) y **MMKV** para producción.
* **Animaciones:** **React Native Reanimated** para temporizadores y transiciones visuales de progreso.

## 3. Experiencia de Usuario (UI/UX)
* [cite_start]**Tema Visual:** La interfaz debe ser **Modo Oscuro** por defecto[cite: 33, 34].
* [cite_start]**Personalización de Color:** Implementar colores específicos por elemento (ej. un color para "pecho", otro para "piernas")[cite: 40, 43].
* [cite_start]**Instrucciones Multimedia:** Incluir mini videos o GIFs de demostración para cada ejercicio[cite: 25, 28].
* [cite_start]**Temporizador de Descanso:** Implementar un descanso fijo de **60 segundos** entre series[cite: 17, 18].
* [cite_start]**Indicadores Visuales:** Usar gráficos, anillos de progreso o barras que se llenen durante el ejercicio para indicar éxito[cite: 53, 54, 72].
* [cite_start]**Widgets:** Diseñar widgets para la pantalla de inicio que muestren la rutina del día y el progreso de repeticiones[cite: 47, 49, 51].

## 4. Funcionalidades y Gamificación
* [cite_start]**Logros y Motivación:** Incluir medallas o insignias por completar hitos (ej. 100 entrenamientos) y un sistema de "rachas" (streaks)[cite: 65, 68].
* [cite_start]**Registro Fotográfico:** Galería dedicada para visualizar el progreso físico a largo plazo[cite: 71, 73].
* [cite_start]**Conectividad:** Sincronización indispensable con Smartwatch/Bandas de fitness (Apple Health/Google Fit)[cite: 79].
* [cite_start]**Social:** Capacidad para publicar resúmenes de entrenamiento en redes sociales como Instagram o X[cite: 85, 87].

## 5. Reglas para el Agente (Antigravity)
* **Seguridad:** Nunca incluir credenciales en el código; utilizar siempre `process.env.EXPO_PUBLIC_...` para Supabase.
* **Estructura:** Seguir una arquitectura de carpetas atómica dentro de `/components` y rutas organizadas en `/app`.
* **Documentación:** Todo componente nuevo debe estar tipado con TypeScript.
* **Contexto:** El agente debe consultar siempre estas directivas antes de proponer cambios en la lógica de entrenamiento.