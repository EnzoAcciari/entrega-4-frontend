import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity
} from 'react-native';
import sensoresData from '../../mock/sensors.json';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/StackNavigator';

type Sensor = {
  id: string;
  nome: string;
  valor: number;
  status: 'OK' | 'Alerta';
  historico: number[];
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'Sensores'>;

export default function SensorListScreen() {
  const [sensores, setSensores] = useState<Sensor[]>([]);
  const navigation = useNavigation<NavigationProp>();

  useEffect(() => {
  const sensoresConvertidos = sensoresData.map((sensor) => ({
    ...sensor,
    status: sensor.status as 'OK' | 'Alerta',
  }));
  setSensores(sensoresConvertidos);
}, []);

  const handlePress = (sensor: Sensor) => {
    navigation.navigate('Detalhe', { sensor });
  };

  const renderItem = ({ item }: { item: Sensor }) => (
    <TouchableOpacity onPress={() => handlePress(item)}>
      <View style={styles.item}>
        <Text style={styles.nome}>{item.nome}</Text>
        <Text style={styles.valor}>Valor: {item.valor}</Text>
        <Text style={item.status === 'OK' ? styles.ok : styles.alerta}>
          Status: {item.status}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Lista de Sensores</Text>
      <FlatList
        data={sensores}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#f2f2f2' },
  titulo: { fontSize: 24, fontWeight: 'bold', marginBottom: 12 },
  item: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 2,
  },
  nome: { fontSize: 18, fontWeight: '600' },
  valor: { fontSize: 16, marginTop: 4 },
  ok: { marginTop: 4, color: 'green', fontWeight: 'bold' },
  alerta: { marginTop: 4, color: 'red', fontWeight: 'bold' },
});