import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase/firebaseConfig";

function Cadastro() {
  const navigate = useNavigate();

  // Estado para cada campo do formulário
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");

  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleCadastro(e) {
    e.preventDefault();
    setMensagem("");
    setCarregando(true);

    try {
      // 1. Cria o usuário no Firebase Authentication (provedor e-mail/senha)
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        email,
        senha
      );

      const uid = userCredential.user.uid;

      // 2. Grava os demais dados no Firestore, na coleção "usuarios",
      //    usando o UID do usuário como ID do documento
      await setDoc(doc(db, "usuarios", uid), {
        uid: uid,
        email: email,
        nome: nome,
        sobrenome: sobrenome,
        dataNascimento: dataNascimento,
      });

      setMensagem("Cadastro realizado com sucesso!");

      // Pequeno delay só para o usuário ver a mensagem antes de navegar
      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch (error) {
      console.error(error);

      // Tratamento de erros mais comuns do Firebase Auth
      if (error.code === "auth/email-already-in-use") {
        setMensagem("Este e-mail já está cadastrado.");
      } else if (error.code === "auth/weak-password") {
        setMensagem("A senha precisa ter no mínimo 6 caracteres.");
      } else if (error.code === "auth/invalid-email") {
        setMensagem("E-mail inválido.");
      } else {
        setMensagem("Erro ao cadastrar: " + error.message);
      }
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Cadastro</h1>

        <form onSubmit={handleCadastro}>
          <label htmlFor="nome">Nome</label>
          <input
            id="nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Digite seu nome"
            required
          />

          <label htmlFor="sobrenome">Sobrenome</label>
          <input
            id="sobrenome"
            type="text"
            value={sobrenome}
            onChange={(e) => setSobrenome(e.target.value)}
            placeholder="Digite seu sobrenome"
            required
          />

          <label htmlFor="dataNascimento">Data de nascimento</label>
          <input
            id="dataNascimento"
            type="date"
            value={dataNascimento}
            onChange={(e) => setDataNascimento(e.target.value)}
            required
          />

          <label htmlFor="email">E-mail</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seuemail@exemplo.com"
            required
          />

          <label htmlFor="senha">Senha</label>
          <input
            id="senha"
            type="password"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            placeholder="Mínimo 6 caracteres"
            required
          />

          <button type="submit" disabled={carregando}>
            {carregando ? "Cadastrando..." : "Cadastrar"}
          </button>
        </form>

        {mensagem && <p className="mensagem">{mensagem}</p>}

        <p className="link-secundario">
          Já tem conta? <Link to="/">Fazer login</Link>
        </p>
      </div>
    </div>
  );
}

export default Cadastro;
