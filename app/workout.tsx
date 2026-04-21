import { MaterialIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useWorkoutStore } from '../store/useWorkoutStore';

export default function WorkoutScreen() {
  const insets = useSafeAreaInsets();
  
  // Extraer estado y métodos de nuestro Store (Zustand)
  const {
    activeExercise, currentSet, totalSets, reps, extraWeight,
    isResting, restTimeLeft, defaultRestTime,
    incrementReps, decrementReps, setExtraWeight,
    completeSet, tickRestTimer, skipRest
  } = useWorkoutStore();

  // Efecto del temporizador global
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isResting && restTimeLeft > 0) {
      interval = setInterval(() => {
        tickRestTimer();
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isResting, restTimeLeft, tickRestTimer]);

  // Función auxiliar para mostrar el tiempo en formato MM:SS
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60).toString().padStart(2, '0');
    const s = (seconds % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <View className="flex-1 bg-surface">
      {/* Header */}
      <View className="flex-row justify-between items-center px-6 py-4 z-10 bg-surface-container-low" style={{ paddingTop: insets.top + 16 }}>
        <TouchableOpacity onPress={() => router.back()} className="w-10 h-10 items-center justify-center rounded-full bg-white/5">
          <MaterialIcons name="close" size={24} color="#b8c3ff" />
        </TouchableOpacity>
        <Text className="font-headline font-bold tracking-[0.2em] text-xs uppercase text-[#b8c3ff]">
          Sesión Activa
        </Text>
        <TouchableOpacity className="w-10 h-10 items-center justify-center rounded-full bg-white/5">
          <MaterialIcons name="more-vert" size={24} color="#b8c3ff" />
        </TouchableOpacity>
      </View>

      <View className="flex-1 px-6 pt-6 pb-24 max-w-md mx-auto w-full">
        
        {/* Renderizado Condicional: Mientras hacemos ejercicio vs Mientras descansamos */}
        {!isResting ? (
          <>
            <View className="flex-col mb-8 mt-2">
              <Text className="font-label text-xs text-primary font-bold tracking-widest uppercase mb-1">
                Serie {currentSet} de {totalSets}
              </Text>
              <Text className="font-headline text-3xl font-bold text-on-surface tracking-tight">{activeExercise}</Text>
            </View>

            <View className="w-full aspect-[16/9] rounded-xl overflow-hidden mb-12 relative flex items-center justify-center bg-surface-container-low">
              <Image 
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAiCx0GA5kolYA5wbCWZwAswrzvzKL-FfKOV2O70NrStOGog__g-elOYqbA-EHzdJe_87hFboSDIx9IHOOdD7R8pmBP1W49Ez-D5zG-j9cJx3zWanW2Mp9wWQmH1aTgQDsPVcRe1Nj2KbmsLIUUHrGr4lBiynupsonSOUJTqdgt9ogY3-KoosnXbVvdQuFOUmEqhfkD4UdC4FVkGgGcEXGz5AanElI-7GH6isONf4MngY2wOQAPqmUenu-Vk34HV4cao5SaUHTRKaYZ' }}
                style={[StyleSheet.absoluteFillObject, { opacity: 0.6 }]}
                contentFit="cover"
              />
              <View className="absolute inset-0 items-center justify-center">
                <View className="w-12 h-12 rounded-full bg-surface-variant/60 items-center justify-center">
                  <MaterialIcons name="play-arrow" size={24} color="#e5e2e1" />
                </View>
              </View>
            </View>

            {/* Reps Counter & Progress Ring */}
            <View className="flex-row items-center justify-center mb-16 relative w-full px-4 gap-6">
              <TouchableOpacity 
                onPress={decrementReps}
                className="w-16 h-16 rounded-full bg-surface-container-highest items-center justify-center shadow-sm"
              >
                <MaterialIcons name="remove" size={32} color="#e5e2e1" />
              </TouchableOpacity>

              <View className="relative w-48 h-48 items-center justify-center">
                <View className="absolute inset-0 rounded-full border-[4px] border-surface-container-highest opacity-30" />
                <View className="absolute inset-0 rounded-full border-[4px] border-primary" style={{ borderLeftColor: 'transparent', borderTopColor: 'transparent', transform: [{ rotate: '-45deg' }] }} />
                
                <View className="items-center justify-center text-center z-10">
                  <Text className="font-headline text-[4rem] leading-none font-bold text-on-surface tracking-tighter">{reps}</Text>
                  <Text className="font-label text-xs text-outline tracking-widest uppercase mt-2">Reps</Text>
                </View>
              </View>

              <TouchableOpacity 
                onPress={incrementReps}
                className="w-16 h-16 rounded-full bg-primary-container items-center justify-center shadow-lg"
              >
                <MaterialIcons name="add" size={32} color="#b8c3ff" />
              </TouchableOpacity>
            </View>

            {/* Secondary UI */}
            <View className="flex-row gap-4 mb-8">
              <View className="bg-surface-container-low rounded-xl p-5 flex-1 justify-between h-24">
                <View className="flex-row justify-between mb-3">
                  <Text className="font-label text-[10px] text-outline tracking-widest uppercase">Descanso</Text>
                  <MaterialIcons name="timer" size={16} color="#8e90a2" />
                </View>
                <Text className="font-headline text-2xl font-bold text-on-surface">{formatTime(defaultRestTime)}</Text>
              </View>

              <View className="bg-surface-container-low rounded-xl p-5 flex-1 justify-between h-24">
                <View className="flex-row justify-between mb-3">
                  <Text className="font-label text-[10px] text-outline tracking-widest uppercase">Peso Extra</Text>
                  <MaterialIcons name="fitness-center" size={16} color="#8e90a2" />
                </View>
                <TextInput 
                  className="w-full bg-transparent border-0 border-b border-outline-variant/30 p-0 pb-1 text-2xl font-headline font-bold text-on-surface focus:border-primary"
                  value={extraWeight > 0 ? `+ ${extraWeight} kg` : '+ 0 kg'}
                  onChangeText={(text) => {
                    const val = parseInt(text.replace(/[^0-9]/g, ''));
                    setExtraWeight(isNaN(val) ? 0 : val);
                  }}
                  keyboardType="numeric"
                />
              </View>
            </View>
          </>
        ) : (
          // Vista de Descanso (Resting View)
          <View className="flex-1 items-center justify-center">
            <Text className="font-label text-primary font-bold tracking-widest uppercase mb-4">Descansando</Text>
            <View className="w-64 h-64 rounded-full border-8 border-surface-container-low items-center justify-center mb-12 relative">
              <View className="absolute inset-0 rounded-full border-8 border-tertiary" style={{ 
                // Animación semi mockeada de progreso
                borderRightColor: 'transparent',
                borderBottomColor: 'transparent',
              }} />
              <Text className="font-headline text-6xl font-bold text-on-surface">{formatTime(restTimeLeft)}</Text>
            </View>
            
            <TouchableOpacity 
              onPress={skipRest}
              className="bg-surface-container-highest px-8 py-4 rounded-full"
            >
              <Text className="text-on-surface font-headline font-bold">Saltar Descanso</Text>
            </TouchableOpacity>
          </View>
        )}

      </View>

      {/* Solo mostramos el botón de completar serie si NO estamos descansando */}
      {!isResting && (
        <View className="absolute bottom-0 left-0 w-full bg-surface/90 px-6 py-6 border-t border-outline-variant/10 z-40" style={{ paddingBottom: insets.bottom + 20 }}>
          <TouchableOpacity 
            className="w-full bg-primary-container py-4 rounded-full flex-row justify-center items-center gap-2"
            onPress={completeSet}
          >
            <Text className="text-[#b8c3ff] font-headline font-bold text-lg">
              {currentSet === totalSets ? "Terminar Entrenamiento" : "Completar Serie"}
            </Text>
            <MaterialIcons name="check-circle" size={24} color="#b8c3ff" />
          </TouchableOpacity>
        </View>
      )}

    </View>
  );
}
