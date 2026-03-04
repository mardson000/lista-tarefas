import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Animated,
} from 'react-native';

// Componente para cada tarefa
const TarefaItem = ({ item, alternarConcluida, removerTarefa }) => {
  const scaleAnim = new Animated.Value(1);

  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, { toValue: 0.95, duration: 100, useNativeDriver: true }),
      Animated.timing(scaleAnim, { toValue: 1, duration: 100, useNativeDriver: true }),
    ]).start();
    alternarConcluida(item.id);
  };

  return (
    <Animated.View style={[styles.itemContainer, item.concluida && styles.itemConcluido, { transform: [{ scale: scaleAnim }] }]}>
      <TouchableOpacity onPress={handlePress} style={{ flex: 1 }}>
        <Text style={[styles.itemText, item.concluida && styles.textoConcluido]}>
          {item.nome}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={() => removerTarefa(item.id)} style={styles.botaoRemover}>
        <Text style={styles.textoRemover}>🗑</Text>
      </TouchableOpacity>
    </Animated.View>
  );
};

export default function App() {
  const [tarefa, setTarefa] = useState('');
  const [lista, setLista] = useState([]);

  const adicionarTarefa = () => {
    if (!tarefa.trim()) {
      Alert.alert('Erro', 'Digite uma tarefa antes de adicionar.');
      return;
    }
    setLista([...lista, { id: Date.now().toString(), nome: tarefa, concluida: false }]);
    setTarefa('');
    Keyboard.dismiss();
  };

  const removerTarefa = (id) => {
    setLista(lista.filter(item => item.id !== id));
  };

  const alternarConcluida = (id) => {
    setLista(lista.map(item =>
      item.id === id ? { ...item, concluida: !item.concluida } : item
    ));
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <Text style={styles.titulo}>💻 To-Do List Pro</Text>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Digite sua tarefa"
          placeholderTextColor="#aaa"
          value={tarefa}
          onChangeText={setTarefa}
          onSubmitEditing={adicionarTarefa}
          returnKeyType="done"
        />
        <TouchableOpacity style={styles.botao} onPress={adicionarTarefa}>
          <Text style={styles.textoBotao}>+</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={lista}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TarefaItem
            item={item}
            alternarConcluida={alternarConcluida}
            removerTarefa={removerTarefa}
          />
        )}
        ListEmptyComponent={<Text style={styles.listaVazia}>Nenhuma tarefa cadastrada 😎</Text>}
        contentContainerStyle={{ paddingBottom: 120 }}
      />

      <Text style={styles.contador}>Total de tarefas: {lista.length}</Text>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#121212', // fundo escuro profissional
  },
  titulo: {
    fontSize: 32,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 25,
    color: '#00e676', // verde neon
  },
  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  input: {
    flex: 1,
    backgroundColor: '#1e1e1e',
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#333',
    color: '#fff',
    fontSize: 16,
    shadowColor: '#00e676',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  botao: {
    backgroundColor: '#00e676',
    marginLeft: 10,
    paddingHorizontal: 20,
    borderRadius: 15,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
  },
  textoBotao: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#121212',
  },
  itemContainer: {
    flexDirection: 'row',
    backgroundColor: '#1f1f1f',
    padding: 18,
    borderRadius: 15,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#00e676',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 5,
  },
  itemConcluido: {
    backgroundColor: '#333',
  },
  itemText: {
    fontSize: 16,
    color: '#fff',
  },
  textoConcluido: {
    textDecorationLine: 'line-through',
    color: '#777',
  },
  botaoRemover: {
    backgroundColor: '#ff1744',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  textoRemover: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  listaVazia: {
    textAlign: 'center',
    color: '#777',
    fontStyle: 'italic',
    marginTop: 20,
  },
  contador: {
    textAlign: 'center',
    marginTop: 15,
    fontWeight: 'bold',
    color: '#00e676',
    fontSize: 16,
  },
});