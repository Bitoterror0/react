// ===================================================================
// CONFIGURAÇÃO DO FIREBASE
// ===================================================================
// Substitua os valores abaixo pelas credenciais do SEU projeto Firebase.
// Você encontra esses dados em:
// Console do Firebase > Configurações do projeto > Seus apps > Configuração do SDK
//
// Passo a passo rápido:
// 1. Acesse https://console.firebase.google.com
// 2. Crie um novo projeto (ou use um existente)
// 3. Vá em "Build > Authentication" e habilite o provedor "E-mail/senha"
// 4. Vá em "Build > Firestore Database" e crie o banco (modo de teste ou produção)
// 5. Vá em "Configurações do projeto" (ícone de engrenagem) > role até "Seus apps"
// 6. Clique em "</>" (Web) para registrar um app web
// 7. Copie o objeto "firebaseConfig" gerado e cole substituindo o objeto abaixo
// ===================================================================

import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBoiKlnJGnTz8mDB5Lp_oWBStYTGdAy7gY",
  authDomain: "somativapucpr-3dfbe.firebaseapp.com",
  projectId: "somativapucpr-3dfbe",
  storageBucket: "somativapucpr-3dfbe.firebasestorage.app",
  messagingSenderId: "413842116348",
  appId: "1:413842116348:web:e4474550159ece849bd179",
};

// Inicializa o Firebase
const app = initializeApp(firebaseConfig);

// Exporta os serviços que vamos usar no projeto
export const auth = getAuth(app);
export const db = getFirestore(app);

export default app;
