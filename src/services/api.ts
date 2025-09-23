import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const DEFAULT_URL = 'http://localhost:8080/api';

let apiInstance = axios.create({ baseURL: DEFAULT_URL });

export const getApi = async () => {
  try {
    const url = await AsyncStorage.getItem('@url_api');
    if (url && url !== apiInstance.defaults.baseURL) {
      apiInstance = axios.create({ baseURL: url });
    }
  } catch (error) {
    console.error('Erro ao carregar URL da API:', error);
  }

  return apiInstance;
};