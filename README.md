# Desafio Digital Twin - Entrega 3

## 🎯 Objetivo

Aplicativo React Native para exibir e registrar dados de sensores de um Digital Twin, com integração real com backend, gráfico dinâmico e entrada de dados.

---

## 🚀 Funcionalidades

- **Tela de Splash:** Tela inicial com botões para navegar.
- **Lista de Sensores:** Consome dados reais do backend (GET /api/readings).
- **Detalhe do Sensor:**
  - Gráfico de histórico usando Victory.
  - Mostra o último valor do sensor.
  - Permite registrar nova leitura (POST /api/readings).
- **Tela de Configurações:** Permite alterar dinamicamente a URL da API (usando AsyncStorage).

---

## 🔗 Integração com Backend

- **GET /api/readings**: busca as leituras e agrupa por sensor.
- **POST /api/readings**: permite adicionar novas leituras via app.
- A URL da API é configurável pelo usuário na tela de configurações.

---

## 📊 Tecnologias utilizadas

- React Native (com Expo)
- TypeScript
- Axios
- React Navigation
- Victory Native (gráficos)
- AsyncStorage

---

## 📦 Estrutura de Pastas

```
src/
├── navigation/
│   └── StackNavigator.tsx
├── screens/
│   ├── SplashScreen.tsx
│   ├── SensorListScreen.tsx
│   ├── SensorDetailScreen.tsx
│   └── SettingsScreen.tsx
├── services/
│   └── api.ts
├── App.tsx
```

---

## 🔧 Como rodar o projeto

1. Clone o repositório:

```bash
git clone https://github.com/EnzoAcciari/entrega-3-frontend.git
cd entrega-3-frontend
```

2. Instale as dependências:

```bash
npm install
```

3. Inicie o app com Expo:

```bash
npx expo start
```

4. Abra o app em um emulador ou no celular com **Expo Go**

---

## 👥 Integrantes do grupo

- **Enzo Rodrigues Acciari** — RM550262  
- **João Felipe Tebaldi** — RM99333  
- **Júlio Antunes de Lima** — RM551788  
- **Matheus Macedo de Sá** — RM552133

---

## 📝 Observações

- A aplicação está totalmente integrada ao backend desenvolvido em Java Spring Boot.
- A URL da API pode ser personalizada pelo usuário via tela de configurações.
- Os dados são persistidos no banco de dados H2 em modo file.
