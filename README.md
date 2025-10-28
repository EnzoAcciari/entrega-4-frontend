# Entrega 4 - Frontend (React Native)

Aplicativo mobile para visualização e envio de leituras de sensores.

---

## 🔑 Funcionalidades

- Tela de Login com autenticação via JWT.
- Armazenamento seguro do token no AsyncStorage.
- Requisições autenticadas (com token JWT no cabeçalho).
- Tela de Configurações para definir dinamicamente a URL da API.
- Visualização de sensores, detalhe com gráfico e envio de leitura.
- Integração completa com backend (Spring Boot).

---

## 📱 Tecnologias

- React Native (Expo)
- TypeScript
- Axios
- Victory Native (gráficos)
- AsyncStorage

---

## ▶️ Como executar

1. Instale as dependências:

```bash
npm install
```
2. Inicie o projeto:

```bash
npx expo start
```
3. Configure a URL da API na tela de "Configurações", por exemplo:

http://192.168.0.24:8080/api


## 🧪 Teste de login

Use as credenciais:

Usuário: admin
Senha: 1234

## ✅ Autenticação

O token JWT é armazenado no AsyncStorage e enviado automaticamente nas requisições autenticadas.

## ⚙️ Estrutura de pastas
      📦src
      ┣ 📂screens         # Telas do app (Login, Sensores, Detalhe, Configurações)
      ┣ 📂services        # API com Axios + JWT
      ┣ 📂navigation      # Navegação com React Navigation
      ┣ 📂assets          # Imagens e recursos
      ┗ App.tsx

## 📸 Demonstração

Tela de Login → Lista de Sensores → Detalhe com gráfico → Enviar leitura → Configurar URL da API.


## 👥 Integrantes do grupo

- **Enzo Rodrigues Acciari** — RM550262  
- **João Felipe Tebaldi** — RM99333  
- **Júlio Antunes de Lima** — RM551788  
- **Matheus Macedo de Sá** — RM552133

---

## 📝 Observações

- O token JWT é enviado automaticamente via header Authorization: Bearer <token>.
- A URL da API pode ser alterada a qualquer momento na tela de configurações.
- O gráfico de leitura usa o VictoryChart com dados em tempo real.

