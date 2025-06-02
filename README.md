# Desafio Digital Twin - Entrega 1

## 🎯 Objetivo

Aplicativo React Native para exibir dados de sensores de um Digital Twin, com funcionalidades de navegação entre telas, visualização de detalhes e configuração de conexão.

---

## 🚀 Funcionalidades

- **Tela de Splash:** Apresenta o nome do desafio com botões para "Começar" e "Configurações".
- **Lista de Sensores:** Exibe uma lista com nome, valor atual e status de cada sensor (OK / Alerta).
- **Detalhe do Sensor:** Exibe o histórico simulado do sensor e um botão para atualizar os dados.
- **Tela de Configurações:** Permite inserir a URL da API para futura integração com o backend.

---

## 🛠️ Tecnologias utilizadas

- [React Native](https://reactnative.dev/)
- [Expo CLI](https://docs.expo.dev/)
- [React Navigation](https://reactnavigation.org/)
- TypeScript
- JSON (mock de dados)

---

## 📦 Estrutura de Pastas

desafio-dt/
├── mock/
│ └── sensors.json
├── src/
│ ├── navigation/
│ │ └── StackNavigator.tsx
│ └── screens/
│ ├── SplashScreen.tsx
│ ├── SensorListScreen.tsx
│ ├── SensorDetailScreen.tsx
│ └── SettingsScreen.tsx
├── App.tsx
├── package.json
├── tsconfig.json
├── README.md

---

## 🔧 Como rodar o projeto

1. Clone o repositório:

```bash
git clone https://github.com/EnzoAcciari/Sprint1-desafio-dt.git
cd desafio-dt

2. Instale as dependências:

npm install

3. Inicie o projeto:

npx expo start

4. Acesso ao app:

Escaneie o QR Code com o app Expo Go

Ou rode em emulador Android/iOS

Ou pressione w para rodar no navegador

```
---

## 🧪 Mock de dados

Os sensores estão definidos em `mock/sensors.json`, contendo:

- `id`
- `nome`
- `valor`
- `status` (`"OK"` ou `"Alerta"`)
- `historico` (**array de valores simulados**)

---

## 👥 Integrantes do grupo

- **Enzo Rodrigues Acciari** — RM550262  
- **João Felipe Tebaldi** — RM99333  
- **Júlio Antunes de Lima** — RM551788  
- **Matheus Macedo de Sá** — RM552133

## ✅ Observações

Os dados utilizados são mockados e não há integração real com backend nesta entrega.

A tela de configurações permite definir uma URL como preparação para entregas futuras.

