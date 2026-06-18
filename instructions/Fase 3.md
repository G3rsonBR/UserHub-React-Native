Vamos criar o app:
“App de Perfis Navegáveis”
Tela 1: Lista de perfis
Tela 2: Detalhes do perfil selecionado

Etapa 1 — Crie o projeto

No terminal:

npx create-expo-app AppNavegacao
cd AppNavegacao
npx expo start

Etapa 2 — Instale o React Navigation

Execute os comandos abaixo (um de cada vez):

npm install @react-navigation/native
npx expo install react-native-screens react-native-safe-area-context
npm install @react-navigation/native-stack

Etapa 3 — Estrutura do projeto

Estrutura sugerida:

App.js
screens/
├── ListaPerfis.js
└── DetalhesPerfil.js

Etapa 4 — Código do App.js

Substitua o conteúdo do seu App.js por:

import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListaPerfis from './screens/ListaPerfis';
import DetalhesPerfil from './screens/DetalhesPerfil';

const Stack = createNativeStackNavigator();

export default function App() {
return (
<NavigationContainer>
<Stack.Navigator>
<Stack.Screen
name="ListaPerfis"
component={ListaPerfis}
options={{ title: 'Meus Perfis' }}
/>
<Stack.Screen
name="DetalhesPerfil"
component={DetalhesPerfil}
options={{ title: 'Detalhes do Perfil' }}
/>
</Stack.Navigator>
</NavigationContainer>
);
}

Etapa 5 — Crie a tela ListaPerfis.js

Crie o arquivo: screens/ListaPerfis.js

import { View, Text, Button, StyleSheet } from 'react-native';

export default function ListaPerfis({ navigation }) {
const perfis = [
{ id: 1, nome: 'Ana Souza', bio: 'Dev Frontend 💻', imagem: 'https://i.pravatar.cc/150?img=10' },
{ id: 2, nome: 'Carlos Lima', bio: 'UI Designer 🎨', imagem: 'https://i.pravatar.cc/150?img=12' },
{ id: 3, nome: 'João Silva', bio: 'Aprendendo React Native 🚀', imagem: 'https://i.pravatar.cc/150?img=13' },
];

return (
<View style={styles.container}>
{perfis.map((p) => (
<View key={p.id} style={styles.card}>
<Text style={styles.nome}>{p.nome}</Text>
<Text>{p.bio}</Text>
<Button
title="Ver Detalhes"
onPress={() => navigation.navigate('DetalhesPerfil', { perfil: p })}
/>
</View>
))}
</View>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
backgroundColor: '#f5f5f5',
padding: 20,
},
card: {
backgroundColor: '#fff',
padding: 20,
borderRadius: 10,
marginBottom: 15,
alignItems: 'center',
},
nome: {
fontSize: 18,
fontWeight: 'bold',
},
});

Etapa 6 — Crie a tela DetalhesPerfil.js

Crie o arquivo: screens/DetalhesPerfil.js

import { View, Text, Image, Button, StyleSheet, Alert } from 'react-native';

export default function DetalhesPerfil({ route, navigation }) {
const { perfil } = route.params;

const handleSeguir = () => {
Alert.alert('Seguindo', `Agora você segue ${perfil.nome}!`);
};

return (
<View style={styles.container}>
<Image source={{ uri: perfil.imagem }} style={styles.image} />
<Text style={styles.nome}>{perfil.nome}</Text>
<Text style={styles.bio}>{perfil.bio}</Text>
<Button title="Seguir" onPress={handleSeguir} />
<View style={{ marginTop: 10 }}>
<Button title="Voltar" onPress={() => navigation.goBack()} />
</View>
</View>
);
}

const styles = StyleSheet.create({
container: {
flex: 1,
alignItems: 'center',
justifyContent: 'center',
padding: 20,
backgroundColor: '#fff',
},
image: {
width: 150,
height: 150,
borderRadius: 75,
marginBottom: 20,
},
nome: {
fontSize: 22,
fontWeight: 'bold',
},
bio: {
fontSize: 16,
color: '#666',
marginBottom: 20,
},
});

Exercício 1 — Adicione mais perfis

Adicione mais 3 pessoas à lista, com nomes, bios e fotos diferentes.
Dica: use https://i.pravatar.cc/150?img=NUMERO.

Exercício 2 — Personalize o cabeçalho

No App.js, altere as opções de tela:

<Stack.Screen
name="ListaPerfis"
component={ListaPerfis}
options={{ title: '👥 Lista de Perfis', headerStyle: { backgroundColor: '#007bff' }, headerTintColor: '#fff' }}
/>

Experimente mudar cores e ícones no título.

Exercício 3 — Adicione botão de “Voltar” na tela de detalhes

Já existe o navigation.goBack(), mas crie um botão customizado:

<Buttontitle="⬅️ Retornar"onPress={() => navigation.goBack()} />

Desafio bônus:

Crie uma tela extra “Sobre o App” com um botão na tela principal que leva até ela.
