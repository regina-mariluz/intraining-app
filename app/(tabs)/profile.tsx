import React from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Switch } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Image } from 'expo-image';

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const [autoWarmup, setAutoWarmup] = React.useState(true);

  return (
    <View className="flex-1 bg-surface-dim">
      <ScrollView 
        className="flex-1 w-full max-w-4xl mx-auto px-6"
        contentContainerStyle={{ 
          paddingTop: insets.top + 24,
          paddingBottom: 128 
        }}
        showsVerticalScrollIndicator={false}
      >
        <View className="flex-row items-center gap-6 mb-12">
          <View className="w-24 h-24 rounded-full overflow-hidden border-4 border-surface-container-low">
            <Image 
              source={{ uri: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDnerpPkCNvxcHtPnThaO62SEt_LAe9_Deyg3sH6ycdzAhGpali9YxaUqq8Ti9BfCix958wa1eKvUxdkpiebmtkOBKyHIq0dzHI8uZ55FnLGFdgnH8hcoJ6xpQfcQ_lB3i3ou9BXGs1BXBc2oDQqlU5E1cwP2pkUr7B-8TNlH9S1d2LjsXTmEl8ehS3fv8K0pdHOgvy7Npu3OxEP4u4KruatdunvbcpOY_06d09TH6fDb9nGV4MT2iMw0ALzqctRq0Swnt9f8lpR5EQ' }}
              style={{ width: '100%', height: '100%' }}
              contentFit="cover"
            />
          </View>
          <View className="flex-1">
            <Text className="font-headline text-3xl text-primary font-bold tracking-tight mb-2 uppercase">Alex Drifter</Text>
            <View className="flex-row items-center gap-2 bg-surface-container-low px-4 py-2 rounded-full self-start">
              <MaterialIcons name="bolt" size={16} color="#00e1ab" />
              <Text className="font-label text-[10px] text-on-surface uppercase tracking-widest">Practicante Intermedio</Text>
            </View>
          </View>
        </View>

        <View className="flex-col gap-8">
          
          <View className="bg-surface-container-low p-6 rounded-[20px] flex-col gap-6">
            <View className="flex-row items-center gap-3">
              <MaterialIcons name="person" size={20} color="#b8c3ff" />
              <Text className="font-headline text-lg font-bold text-on-surface uppercase tracking-wide">Cuenta</Text>
            </View>
            <View className="flex-col gap-6">
              <View className="border-b-2 border-outline-variant/30 pb-2">
                <Text className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-2">Email</Text>
                <TextInput className="w-full text-on-surface font-body p-0 border-0" value="alex.drifter@kinetic.app" editable={false} />
              </View>
              <View className="border-b-2 border-outline-variant/30 pb-2">
                <Text className="font-label text-xs text-on-surface-variant uppercase tracking-widest mb-2">Contraseña</Text>
                <TextInput className="w-full text-on-surface font-body p-0 border-0" value="********" secureTextEntry editable={false} />
              </View>
            </View>
            <TouchableOpacity className="self-start mt-2">
              <Text className="font-label text-xs text-primary uppercase tracking-widest">Editar Detalles</Text>
            </TouchableOpacity>
          </View>

          <View className="bg-surface-container-low p-6 rounded-[20px] flex-col gap-6">
            <View className="flex-row items-center gap-3">
              <MaterialIcons name="timer" size={20} color="#00e1ab" />
              <Text className="font-headline text-lg font-bold text-on-surface uppercase tracking-wide">Preferencias</Text>
            </View>
            <View className="flex-col gap-4">
              <View className="flex-row justify-between items-center bg-surface p-4 rounded-xl">
                <Text className="font-body text-on-surface">Descanso Predeterminado</Text>
                <View className="flex-row items-center gap-4">
                  <Text className="font-headline font-bold text-lg text-tertiary">90s</Text>
                  <View className="flex-row gap-2">
                    <TouchableOpacity className="w-8 h-8 rounded-full bg-surface-container-highest items-center justify-center">
                      <MaterialIcons name="remove" size={16} color="#e5e2e1" />
                    </TouchableOpacity>
                    <TouchableOpacity className="w-8 h-8 rounded-full bg-primary-container items-center justify-center">
                      <MaterialIcons name="add" size={16} color="#e5e2e1" />
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
              <View className="flex-row justify-between items-center bg-surface p-4 rounded-xl">
                <Text className="font-body text-on-surface">Auto Calentamiento</Text>
                <Switch 
                  trackColor={{ false: '#353534', true: '#00e1ab' }}
                  thumbColor={'#e5e2e1'}
                  value={autoWarmup}
                  onValueChange={setAutoWarmup}
                />
              </View>
            </View>
          </View>

          <View className="bg-surface-container-low p-6 rounded-[20px] flex-col gap-5">
            <View className="flex-row items-center gap-3">
              <MaterialIcons name="sync" size={20} color="#ffb0cb" />
              <Text className="font-headline text-lg font-bold text-on-surface uppercase tracking-wide">Integraciones</Text>
            </View>
            
            <View className="flex-row items-center justify-between p-4 bg-surface rounded-xl border border-outline-variant/10">
              <View className="flex-row items-center gap-3">
                <View className="w-10 h-10 bg-white rounded-full items-center justify-center">
                  <MaterialIcons name="favorite" size={20} color="#000" />
                </View>
                <Text className="font-body font-medium text-on-surface">Apple Health</Text>
              </View>
              <View className="bg-primary-container/20 px-3 py-1 rounded-full">
                <Text className="font-label text-[10px] text-primary uppercase tracking-widest">Conectado</Text>
              </View>
            </View>

            <View className="flex-row items-center justify-between p-4 bg-surface rounded-xl border border-outline-variant/10">
              <View className="flex-row items-center gap-3">
                <View className="w-10 h-10 bg-white rounded-full items-center justify-center">
                  <MaterialIcons name="directions-run" size={20} color="#000" />
                </View>
                <Text className="font-body font-medium text-on-surface">Google Fit</Text>
              </View>
              <TouchableOpacity>
                <Text className="font-label text-xs text-on-surface-variant uppercase tracking-widest">Conectar</Text>
              </TouchableOpacity>
            </View>
          </View>

        </View>

        <TouchableOpacity className="flex-row items-center justify-center gap-2 mt-12">
          <MaterialIcons name="logout" size={20} color="#ffb4ab" />
          <Text className="font-headline font-bold text-error uppercase tracking-widest text-xs">Cerrar Sesión</Text>
        </TouchableOpacity>

      </ScrollView>
    </View>
  );
}
