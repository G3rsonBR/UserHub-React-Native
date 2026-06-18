import { Stack } from 'expo-router'

export default function UsuariosLayout() {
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
        options={{ title: 'Lista de Usuários 👥' }}
      />
      <Stack.Screen
        name="[id]"
        options={{ title: 'Detalhes do Usuário' }}
      />
    </Stack>
  )
}
