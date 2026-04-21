import React from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';

export default function ExploreScreen() {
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
        {/* Search Bar (Ghost Input) */}
        <View className="mb-10 relative">
          <View className="flex-row items-center border-b border-outline-variant/30 pb-2">
            <MaterialIcons name="search" size={24} color="#c4c5d9" className="mr-3" />
            <TextInput 
              className="flex-1 bg-transparent border-0 text-on-surface font-body text-lg h-10 ml-2" 
              placeholder="Buscar rutinas, músculos, o metas..." 
              placeholderTextColor="#c4c5d9"
            />
            <TouchableOpacity>
              <MaterialIcons name="mic" size={24} color="#c4c5d9" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Section Title */}
        <View className="mb-8">
          <Text className="font-headline font-extrabold text-4xl text-on-surface tracking-tight">BIBLIOTECA</Text>
          <Text className="font-body text-on-surface-variant mt-2 text-base">Domina tu propio peso.</Text>
        </View>

        {/* Filters (Glassmorphism Pills) */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="flex-row gap-3 pb-4 mb-8">
          <TouchableOpacity className="px-6 py-2 rounded-full bg-surface-container-high mr-3">
            <Text className="text-on-surface font-label text-xs uppercase tracking-[0.05em]">Todo</Text>
          </TouchableOpacity>
          <TouchableOpacity className="px-6 py-2 rounded-full bg-primary-container mr-3" style={{ shadowColor: "#2e5bff", shadowOffset: { width: 0, height: 0 }, shadowOpacity: 0.4, shadowRadius: 16 }}>
            <Text className="text-white font-label text-xs uppercase tracking-[0.05em]">Empuje</Text>
          </TouchableOpacity>
          <TouchableOpacity className="px-6 py-2 rounded-full bg-surface-container-high mr-3">
            <Text className="text-on-surface font-label text-xs uppercase tracking-[0.05em]">Tirón</Text>
          </TouchableOpacity>
          <TouchableOpacity className="px-6 py-2 rounded-full bg-surface-container-high mr-3">
            <Text className="text-on-surface font-label text-xs uppercase tracking-[0.05em]">Piernas</Text>
          </TouchableOpacity>
          <TouchableOpacity className="px-6 py-2 rounded-full bg-surface-container-high mr-3">
            <Text className="text-on-surface font-label text-xs uppercase tracking-[0.05em]">Movilidad</Text>
          </TouchableOpacity>
        </ScrollView>

        {/* Routine Cards Layout */}
        <View className="flex-col gap-8">
          
          {/* Card 1: Push Foundations */}
          <View className="relative bg-surface-container-low rounded-[24px] overflow-hidden group min-h-[280px]">
            <Image 
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUisEtIBRBELJroHj33D04xuIZaVTN8Nh2x17ChLMiYjFREFECh92i63Z6KCVn3jLN0eZ4Yk70ZllQdNvH97yHGwlGC7gEJ3WITO9fyZufh0yg1SbIppl7rtgP-095laK4Q05BRXZ7BVb0C45lK_4UOmp2tmGVmgqXppJyhRz4aKR1jq0D9geNhh38kKu6dwbZwLYDrC8uihgDeOFo4IKyDXqoz7UqTxxZeDHl2uI7p1dp3iMrq-fDGFwFg_7aQ230NP3lXcBF95sf' }}
              style={[StyleSheet.absoluteFillObject, { opacity: 0.4 }]}
              contentFit="cover"
            />
            <View className="absolute inset-0 bg-surface/50" />
            <View className="absolute inset-0 p-6 flex-col justify-end">
              <View className="flex-row items-center gap-3 mb-4">
                <View className="px-3 py-1 bg-surface-variant/80 rounded-full border border-outline-variant/30">
                  <Text className="text-primary font-label text-[10px] uppercase tracking-widest">Principiante</Text>
                </View>
                <View className="flex-row items-center gap-1">
                  <MaterialIcons name="timer" size={14} color="#c4c5d9" />
                  <Text className="text-on-surface-variant font-label text-xs">45 MIN</Text>
                </View>
              </View>
              <Text className="font-headline font-bold text-3xl md:text-5xl text-on-surface mb-2 tracking-tight">Fundamentos de Empuje</Text>
              <View className="flex-row justify-between items-end">
                <Text className="font-body text-on-surface-variant text-sm max-w-[80%]">Domina la mecánica de los movimientos de empuje horizontal y vertical. Enfocado en la técnica.</Text>
                <TouchableOpacity className="w-12 h-12 rounded-full bg-primary-container items-center justify-center" style={{ shadowColor: "#000", shadowOffset: { width: 0, height: 8 }, shadowOpacity: 0.4, shadowRadius: 32 }}>
                  <MaterialIcons name="play-arrow" size={24} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Card 2 & 3 row */}
          <View className="flex-row gap-4">
            {/* Card 2: Pull Mastery */}
            <View className="relative bg-surface-container-low rounded-[24px] overflow-hidden flex-1 min-h-[220px]">
              <Image 
                source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxIJigyWVZIzDQbQ_WipeXHivvcNtgpE3lKYtGSOKv-zpY8vW3ydqEXu_O3m0aEz8QLWrEoGH6kEOEhERJNaGhHX29Twaj368yJRkoxY37_30lkHUrJGT-KSXZ_H9F8VfW6BclLFokchSdCFULZteW27pS1ayKusOK6diOZ_5FG5DgEcudyNOvlJfPkyEj1hLYbLWYPX-ENCjkRBfm0FC6vPudbYh5u8Oz-pmEJvMEMJX3l94p1Fd0i9JoXKpMCIGpjN9kBDVdSp7S' }}
                style={[StyleSheet.absoluteFillObject, { opacity: 0.3 }]}
                contentFit="cover"
              />
              <View className="absolute inset-0 bg-surface/60" />
              <View className="absolute inset-0 p-5 flex-col justify-between">
                <View className="items-end">
                  <View className="px-3 py-1 bg-surface-variant/80 rounded-full border border-outline-variant/30">
                    <Text className="text-secondary font-label text-[10px] uppercase tracking-widest">Intermedio</Text>
                  </View>
                </View>
                <View>
                  <View className="flex-row items-center gap-1 mb-2">
                    <MaterialIcons name="timer" size={14} color="#c4c5d9" />
                    <Text className="text-on-surface-variant font-label text-xs">60 MIN</Text>
                  </View>
                  <Text className="font-headline font-bold text-2xl text-on-surface mb-4 tracking-tight">Maestría de Tirón</Text>
                  <View className="flex-row gap-2">
                    <View className="h-1 flex-1 bg-secondary rounded-full" />
                    <View className="h-1 flex-1 bg-secondary rounded-full" />
                    <View className="h-1 flex-1 bg-surface-container-high rounded-full" />
                  </View>
                </View>
              </View>
            </View>

            {/* Card 3: Leg Power */}
            <View className="relative bg-surface-container-low rounded-[24px] overflow-hidden flex-1 min-h-[220px]">
              <View className="absolute top-0 right-0 p-4">
                <MaterialIcons name="bolt" size={32} color="#00e1ab" style={{ opacity: 0.5 }} />
              </View>
              <View className="absolute inset-0 p-5 flex-col justify-end">
                <View className="flex-row items-center gap-3 mb-3">
                  <View className="px-3 py-1 bg-surface-variant/80 rounded-full border border-outline-variant/30">
                    <Text className="text-tertiary font-label text-[10px] uppercase tracking-widest">Avanzado</Text>
                  </View>
                </View>
                <Text className="font-headline font-bold text-2xl text-on-surface mb-2 tracking-tight">Poder de Piernas</Text>
                <Text className="font-body text-on-surface-variant text-xs mb-4">Pliometría explosiva y rango profundo.</Text>
                <View className="flex-row justify-between items-center border-t border-outline-variant/30 pt-3">
                  <View className="flex-row items-center gap-1">
                    <MaterialIcons name="timer" size={14} color="#c4c5d9" />
                    <Text className="text-on-surface-variant font-label text-xs">50 MIN</Text>
                  </View>
                  <Text className="text-on-surface-variant font-label text-[10px]">8 EJER.</Text>
                </View>
              </View>
            </View>
          </View>

          {/* Card 4: Full Body Mobility */}
          <View className="relative bg-surface-container-low rounded-[24px] overflow-hidden min-h-[200px]">
            <View className="absolute right-0 top-0 bottom-0 w-1/2 bg-primary-container/10" />
            <View className="absolute inset-0 p-6 flex-col justify-center">
              <View className="max-w-[70%]">
                <View className="flex-row items-center gap-3 mb-4">
                  <View className="px-3 py-1 bg-surface-variant/80 rounded-full border border-outline-variant/30">
                    <Text className="text-primary-fixed-dim font-label text-[10px] uppercase tracking-widest">Recuperación</Text>
                  </View>
                  <View className="flex-row items-center gap-1">
                    <MaterialIcons name="timer" size={14} color="#c4c5d9" />
                    <Text className="text-on-surface-variant font-label text-xs">30 MIN</Text>
                  </View>
                </View>
                <Text className="font-headline font-bold text-2xl md:text-3xl text-on-surface mb-2 tracking-tight">Movilidad Completa</Text>
                <Text className="font-body text-on-surface-variant text-sm mb-4">Recuperación activa esencial. Desbloquea articulaciones y previene lesiones.</Text>
                <TouchableOpacity className="px-6 py-3 rounded-full bg-surface-container-high border border-outline-variant/30 self-start">
                  <Text className="text-on-surface font-label text-xs uppercase tracking-widest">Ver Detalles</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

        </View>
      </ScrollView>
    </View>
  );
}
