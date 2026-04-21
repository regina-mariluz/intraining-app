import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Platform, StyleSheet, TouchableOpacity, RefreshControl } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { WorkoutService } from '../../libs/services/workoutService';
import { useWorkoutStore } from '../../store/useWorkoutStore';

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const [refreshing, setRefreshing] = useState(false);
  const [stats, setStats] = useState({ totalReps: 0, sessions: 0 });
  const [isDataLoaded, setIsDataLoaded] = useState(false);

  // Truco: Suscribirnos a los cambios de la sesión para refetchear
  const currentSet = useWorkoutStore(state => state.currentSet);
  const isResting = useWorkoutStore(state => state.isResting);

  const loadData = async () => {
    const weeklyStats = await WorkoutService.getWeeklyStats();
    setStats(weeklyStats);
    setIsDataLoaded(true);
  };

  useEffect(() => {
    loadData();
  }, [currentSet, isResting]); // Reload automatico tras completar cosas del store

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  // Mocked calculations based on real data
  const consistency = Math.min(100, Math.round((stats.sessions / 4) * 100)) || 0; // Meta: 4 sesiones sem
  const volumePercentage = Math.min(100, Math.round((stats.totalReps / 500) * 100)) || 0; // Meta: 500 reps sem

  return (
    <View className="flex-1 bg-surface-dim">
      <ScrollView 
        className="flex-1 w-full max-w-4xl mx-auto px-6"
        contentContainerStyle={{ 
          paddingTop: insets.top + 48,
          paddingBottom: 128 
        }}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#b8c3ff" />}
      >
        {/* Header & Streak */}
        <View className="flex-row justify-between items-start mb-16">
          <View>
            <Text className="font-headline text-4xl md:text-5xl font-bold tracking-tight text-on-surface mb-1">
              Buenos Días,
            </Text>
            <Text className="font-body text-xl text-on-surface-variant">Atleta.</Text>
          </View>
          <View className="flex-row items-center gap-2 bg-surface-container-high px-5 py-2.5 rounded-full">
            <MaterialIcons name="local-fire-department" size={20} color="#ffb0cb" />
            <Text className="font-headline font-bold text-on-surface text-sm tracking-wide">
              {stats.sessions} Días
            </Text>
          </View>
        </View>

        {/* Activity Rings (Responsive to Supabase Data) */}
        <View className="flex-row justify-between gap-6 mb-16">
          {/* Consistency */}
          <View className="flex-col items-center gap-4 flex-1">
            <View className="relative w-20 h-20 items-center justify-center">
              <View className="absolute inset-0 rounded-full border-[8px] border-surface-container-highest opacity-30" />
              <View className="absolute inset-0 rounded-full border-[8px] border-primary" style={{ borderLeftColor: 'transparent', transform: [{ rotate: `${45 + (consistency * 3.6)}deg` }] }} />
              <Text className="font-headline font-bold text-xl text-on-surface">
                {consistency}<Text className="text-sm">%</Text>
              </Text>
            </View>
            <Text className="font-label text-[10px] uppercase tracking-[0.05em] text-on-surface-variant text-center">
              Consistencia
            </Text>
          </View>

          {/* Volume */}
          <View className="flex-col items-center gap-4 flex-1">
            <View className="relative w-20 h-20 items-center justify-center">
              <View className="absolute inset-0 rounded-full border-[8px] border-surface-container-highest opacity-30" />
              <View className="absolute inset-0 rounded-full border-[8px] border-secondary" style={{ borderRightColor: 'transparent', borderBottomColor: 'transparent' }} />
              <Text className="font-headline font-bold text-xl text-on-surface">
                {stats.totalReps}<Text className="text-[10px]">\nreps</Text>
              </Text>
            </View>
            <Text className="font-label text-[10px] uppercase tracking-[0.05em] text-on-surface-variant text-center">
              Vol. Semanal
            </Text>
          </View>

          {/* Frequency */}
           <View className="flex-col items-center gap-4 flex-1">
            <View className="relative w-20 h-20 items-center justify-center">
              <View className="absolute inset-0 rounded-full border-[8px] border-surface-container-highest opacity-30" />
              <View className="absolute inset-0 rounded-full border-[8px] border-tertiary" style={{ borderRightColor: 'transparent' }} />
              <Text className="font-headline font-bold text-xl text-on-surface">
                {stats.sessions}<Text className="text-sm">/4</Text>
              </Text>
            </View>
            <Text className="font-label text-[10px] uppercase tracking-[0.05em] text-on-surface-variant text-center">
              Sesiones
            </Text>
          </View>
        </View>

        {/* Primary Action Card: Start Today's Workout */}
        <TouchableOpacity 
          onPress={() => router.push('/workout')}
          activeOpacity={0.8}
          className="bg-surface-container-low rounded-[32px] p-8 md:p-12 relative overflow-hidden group min-h-[320px] justify-end flex-col"
        >
          {/* Gradiente sutil y overlay */}
          <Image 
            source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB4TBXyTJnb0luUULK3cpuupPKiwYcLTX9ldy6Y8NEH3uBvUSpgKUYu5gpaLPOQ6Kr8aAJAYB8DTTG_rJXYoVYUpWUMTIVa6SNCClK6Qw4qGnEZ0MaIDHJUaQMq_DT6wVs8dpZBOmIBPQRD0IcJbFw_4m3hhu5IQW4Vp2WQE0P1OKN3tRUXvDp6-MPx14m9AkTAyK9yVEXdz5EiK40hHHSjHjKdyw_uOcSg0gFi0rYFXVH_gB-hvL7bqBjkgzEk16vepkjM94qNt_F-' }}
            style={[StyleSheet.absoluteFillObject, { opacity: 0.1 }]}
            contentFit="cover"
          />
          <View className="absolute inset-0 bg-primary-container/10" />

          <View className="relative z-10 w-full flex-row justify-between items-end">
            <View className="flex-1 pr-4">
              <Text className="font-label text-[10px] uppercase tracking-[0.05em] text-primary mb-3">
                Protocolo de Hoy
              </Text>
              <Text className="font-headline text-5xl md:text-7xl font-bold text-on-surface leading-none mb-4">
                Día de Tirón
              </Text>
              <Text className="font-body text-on-surface-variant text-base md:text-lg max-w-sm">
                Comienza la rutina actual y mira cómo tus métricas se actualizan.
              </Text>
            </View>

            {/* Glassmorphism Play Button */}
            <View className="w-16 h-16 rounded-full flex items-center justify-center bg-surface-variant/60" style={{
              shadowColor: "#2e5bff", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.2, shadowRadius: 16
            }}>
              <MaterialIcons name="play-arrow" size={32} color="#b8c3ff" />
            </View>
          </View>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}
