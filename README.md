# Atividade Somativa 2 — React + Firebase

Aplicação React com 3 páginas (Cadastro, Login e Principal), navegação via
React Router DOM e autenticação/dados via Firebase (Authentication + Firestore).

## Estrutura do projeto

```
src/
 ├─ firebase/
 │   └─ firebaseConfig.js   -> configuração e inicialização do Firebase
 ├─ routes/
 │   └─ AppRoutes.jsx       -> arquivo separado com todas as rotas
 ├─ pages/
 │   ├─ Cadastro.jsx        -> Página 1: cria usuário (Auth) + grava dados (Firestore)
 │   ├─ Login.jsx           -> Página 2: valida login no Firebase Auth
 │   └─ Principal.jsx       -> Página 3: busca e exibe dados do usuário logado
 ├─ App.jsx
 ├─ main.jsx
 └─ index.css
```

## 1. Configurando o Firebase

1. Acesse https://console.firebase.google.com e crie um novo projeto.
2. No menu lateral, vá em **Build > Authentication** > aba **Sign-in method**
   e habilite o provedor **E-mail/senha**.
3. No menu lateral, vá em **Build > Firestore Database** e clique em
   **Criar banco de dados** (pode iniciar em modo de teste).
4. Vá em **Configurações do projeto** (ícone de engrenagem, no topo) e role
   até **Seus apps**. Clique no ícone **</>** (Web) para registrar um app web.
5. Copie o objeto `firebaseConfig` exibido e cole em
   `src/firebase/firebaseConfig.js`, substituindo os valores de exemplo:

```js
const firebaseConfig = {
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "...",
};
```

## 2. Instalando e rodando localmente

```bash
npm install
npm run dev
```

A aplicação abre em `http://localhost:5173`.

## 3. Build e Deploy (Firebase Hosting)

```bash
# Instala a CLI do Firebase (se ainda não tiver)
npm install -g firebase-tools

# Faz login na sua conta Google/Firebase
firebase login

# Inicializa o Hosting no projeto (rode na raiz do projeto)
firebase init hosting
```

Durante o `firebase init hosting`, responda:
- **What do you want to use as your public directory?** → `dist`
- **Configure as a single-page app (rewrite all urls to /index.html)?** → `Yes`
- **Set up automatic builds and deploys with GitHub?** → `No` (opcional)
- Se perguntar se quer sobrescrever `dist/index.html`: **No**

Depois disso:

```bash
# Gera a build de produção
npm run build

# Publica no Firebase Hosting
firebase deploy
```

Ao final, o terminal mostra a URL pública (algo como
`https://SEU_PROJETO.web.app`) — é esse link que qualquer pessoa pode acessar.

## Observações

- A pasta `node_modules` foi removida deste pacote ZIP (será recriada com
  `npm install`).
- O arquivo de rotas está separado em `src/routes/AppRoutes.jsx`, conforme
  pedido no enunciado.
- Os dados do usuário (nome, sobrenome, data de nascimento) são salvos no
  Firestore na coleção `usuarios`, usando o **UID** do usuário (gerado pelo
  Firebase Authentication) como ID do documento.
