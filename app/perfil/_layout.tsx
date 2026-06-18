import { Stack } from 'expo-router'

export default function PerfilLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: '#007bff' },
        headerTintColor: '#fff',
        headerTitleStyle: { color: '#fff' },
      }}
    >
      <Stack.Screen
        name="index"
        options={{ title: 'Lista de Perfis' }}
      />
      <Stack.Screen
        name="[id]"
        options={{ title: 'Detalhes do Perfil' }}
      />
    </Stack>
  )
}
