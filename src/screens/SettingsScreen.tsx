import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';

export default function SettingsScreen() {
  const [url, setUrl] = useState('');

  const salvarUrl = () => {
    // Aqui apenas mostramos um alerta, mas poderíamos salvar em AsyncStorage
    Alert.alert('URL salva', `A URL ${url} foi salva com sucesso!`);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Informe a URL da API:</Text>
      <TextInput
        style={styles.input}
        placeholder="http://localhost:3000/api"
        value={url}
        onChangeText={setUrl}
        autoCapitalize="none"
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