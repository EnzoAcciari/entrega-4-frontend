import React, { useState } from 'react';
import { View, Text, Button, FlatList, StyleSheet } from 'react-native';
import { RouteProp, useRoute } from '@react-navigation/native';
import type { RootStackParamList } from '../navigation/StackNavigator';

type SensorDetailRouteProp = RouteProp<RootStackParamList, 'Detalhe'>;

export default function SensorDetailScreen() {
  const route = useRoute<SensorDetailRouteProp>();
  const { sensor } = route.params;

  const [historico, setHistorico] = useState<number[]>(sensor.historico);

  const atualizar = () => {
    const novaLeitura = Number((sensor.valor + Math.random() * 2 - 1).toFixed(2));
    const novoHistorico = [...historico.slice(1), novaLeitura];
    setHistorico(novoHistorico);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>{sensor.nome}</Text>
      <Text style={styles.valorAtual}>Valor atual: {historico[historico.length - 1]}</Text>
      <Text style={styles.subtitulo}>Histórico</Text>
      <FlatList
        data={historico}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item, index }) => (
          <Text>#{index + 1}: {item}</Text>
        )}
      />
      <View style={styles.btn}>
        <Button title="Atualizar" onPress={atualizar} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 8 },
  valorAtual: { fontSize: 18, marginBottom: 16 },
  subtitulo: { fontSize: 18, fontWeight: '600', marginTop: 16 },
  btn: { marginTop: 24 }
});