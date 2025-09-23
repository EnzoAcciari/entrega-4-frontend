import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function SettingsScreen() {
  const [url, setUrl] = useState('');

  const STORAGE_KEY = 'API_URL';

  // Carregar a URL salva ao abrir a tela
  useEffect(() => {
    const loadUrl = async () => {
      try {
        const savedUrl = await AsyncStorage.getItem(STORAGE_KEY);
        if (savedUrl) {
          setUrl(savedUrl);
        }
      } catch (error) {
        console.error('Erro ao carregar a URL:', error);
      }
    };

    loadUrl();
  }, []);

  // Salvar a URL no AsyncStorage
  const salvarUrl = async () => {
    try {
      await AsyncStorage.setItem(STORAGE_KEY, url);
      Alert.alert('Sucesso', `A URL "${url}" foi salva com sucesso!`);
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível salvar a URL');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Informe a URL da API:</Text>
      <TextInput
        style={styles.input}
        placeholder="http://192.168.x.x:8080/api"
        value={url}
        onChangeText={setUrl}
        autoCapitalize="none"
        keyboardType="url"
      />
      <Button title="Salvar" onPress={salvarUrl} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, justifyContent: 'center' },
  label: { fontSize: 16, marginBottom: 8 },
  input: {
    height: 40,
    borderColor: '#ccc',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 8,
    marginBottom: 16,
  },
});