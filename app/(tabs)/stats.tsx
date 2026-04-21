import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function StatsScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View className="flex-1 bg-surface-dim">
      <ScrollView 
        className="flex-1 w-full max-w-7xl mx-auto px-6"
        contentContainerStyle={{ 
          paddingTop: insets.top + 24,
          paddingBottom: 128 
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-col gap-2 mb-12">
          <Text className="font-headline font-extrabold text-5xl text-primary tracking-tight">Estadísticas</Text>
          <Text className="font-body text-base text-on-surface-variant">Actividad de los últimos 30 días</Text>
        </View>

        <View className="flex-row gap-6 mb-8">
          <View className="bg-surface-container-low rounded-xl p-6 flex-1 h-48 justify-between relative overflow-hidden">
            <View className="flex-row justify-between items-start z-10">
              <Text className="font-label text-xs tracking-widest text-on-surface-variant uppercase">Consistencia</Text>
              <MaterialIcons name="local-fire-department" size={20} color="#ffb0cb" />
            </View>
            <View className="z-10">
              <Text className="font-headline font-bold text-5xl text-secondary">
                86<Text className="text-3xl text-secondary/50">%</Text>
              </Text>
              <Text className="text-sm text-on-surface-variant mt-2 font-body">+12% mes anterior</Text>
            </View>
          </View>

          <View className="bg-surface-container-low rounded-xl p-6 flex-1 h-48 justify-between">
            <View className="flex-row justify-between items-start">
              <Text className="font-label text-xs tracking-widest text-on-surface-variant uppercase">Volumen Total</Text>
              <MaterialIcons name="fitness-center" size={20} color="#00e1ab" />
            </View>
            <View>
              <Text className="font-headline font-bold text-5xl text-tertiary">
                14.2<Text className="text-3xl text-tertiary/50">k</Text>
              </Text>
              <Text className="text-sm text-on-surface-variant mt-2 font-body">reps completadas</Text>
            </View>
          </View>
        </View>

        <View className="bg-surface-container-low rounded-xl p-6 h-64 mb-8 justify-end">
          <View className="absolute top-6 left-6">
            <Text className="font-label text-xs tracking-widest text-on-surface-variant uppercase">Frecuencia Semanal</Text>
          </View>
          <View className="flex-row items-end justify-between gap-2 h-32 pt-10">
            <View className="flex-1 bg-primary/20 rounded-t-sm" style={{ height: '40%' }} />
            <View className="flex-1 bg-primary/40 rounded-t-sm" style={{ height: '60%' }} />
            <View className="flex-1 bg-primary/30 rounded-t-sm" style={{ height: '50%' }} />
            <View className="flex-1 bg-primary rounded-t-sm" style={{ height: '90%' }} />
            <View className="flex-1 bg-primary/20 rounded-t-sm" style={{ height: '30%' }} />
            <View className="flex-1 bg-primary/50 rounded-t-sm" style={{ height: '70%' }} />
            <View className="flex-1 bg-primary/80 rounded-t-sm" style={{ height: '85%' }} />
          </View>
          <View className="flex-row justify-between mt-4">
            {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(day => (
              <Text key={day} className="text-xs text-on-surface-variant font-body">{day}</Text>
            ))}
          </View>
        </View>

        <View>
          <Text className="font-body text-xl font-medium text-on-surface mb-6">Récords Personales</Text>
          <View className="flex-col gap-4">
            
            <View className="bg-surface-container-low rounded-xl p-5 flex-row justify-between items-center">
              <View>
                <Text className="font-label text-xs tracking-widest text-on-surface-variant uppercase mb-1">Muscle Ups</Text>
                <Text className="font-headline font-bold text-3xl text-primary">8 <Text className="text-lg text-primary/50">reps</Text></Text>
              </View>
              <View className="w-12 h-12 rounded-full border-4 border-primary/20 items-center justify-center">
                <MaterialIcons name="arrow-upward" size={16} color="#b8c3ff" />
              </View>
            </View>

            <View className="bg-surface-container-low rounded-xl p-5 flex-row justify-between items-center">
              <View>
                <Text className="font-label text-xs tracking-widest text-on-surface-variant uppercase mb-1">Handstand PU</Text>
                <Text className="font-headline font-bold text-3xl text-secondary">12 <Text className="text-lg text-secondary/50">reps</Text></Text>
              </View>
              <View className="w-12 h-12 rounded-full border-4 border-secondary/20 items-center justify-center">
                <MaterialIcons name="star" size={16} color="#ffb0cb" />
              </View>
            </View>

            <View className="bg-surface-container-low rounded-xl p-5 flex-row justify-between items-center">
              <View>
                <Text className="font-label text-xs tracking-widest text-on-surface-variant uppercase mb-1">Front Lever</Text>
                <Text className="font-headline font-bold text-3xl text-tertiary">15 <Text className="text-lg text-tertiary/50">s</Text></Text>
              </View>
              <View className="w-12 h-12 rounded-full border-4 border-tertiary/20 items-center justify-center">
                <MaterialIcons name="arrow-upward" size={16} color="#00e1ab" />
              </View>
            </View>

          </View>
        </View>

      </ScrollView>
    </View>
  );
}
