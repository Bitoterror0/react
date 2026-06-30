import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [carregando, setCarregando] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setMensagem("");
    setCarregando(true);

    try {
      // Faz a validação do e-mail e senha direto no Firebase Authentication
      await signInWithEmailAndPassword(auth, email, senha);

      // Se não der erro, as credenciais são válidas -> vai para a página Principal
      navigate("/principal");
    } catch (error) {
      console.error(error);

      // Qualquer erro de login (usuário não existe, senha errada, etc)
      // cai na mensagem padrão pedida no enunciado
      setMensagem("Usuário não está cadastrado.");
    } finally {
      setCarregando(false);
    }
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Login</h1>

        <form onSubmit={handleLogin}>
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
            placeholder="Digite sua senha"
            required
          />

          <button type="submit" disabled={carregando}>
            {carregando ? "Acessando..." : "Acessar"}
          </button>
        </form>

        {mensagem && <p className="mensagem erro">{mensagem}</p>}

        <p className="link-secundario">
          Não tem conta? <Link to="/cadastro">Cadastre-se</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
