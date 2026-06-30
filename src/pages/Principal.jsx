import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase/firebaseConfig";

function Principal() {
  const navigate = useNavigate();

  const [dadosUsuario, setDadosUsuario] = useState(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    // onAuthStateChanged fica "escutando" se há um usuário logado.
    // Isso garante que, mesmo se a página recarregar, ainda saibamos quem está logado.
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        // Se não houver usuário logado, volta para o Login
        navigate("/");
        return;
      }

      try {
        // Busca o documento do usuário no Firestore usando o UID
        const docRef = doc(db, "usuarios", user.uid);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setDadosUsuario(docSnap.data());
        } else {
          setErro("Não foram encontrados dados cadastrais para este usuário.");
        }
      } catch (e) {
        console.error(e);
        setErro("Erro ao buscar os dados do usuário.");
      } finally {
        setCarregando(false);
      }
    });

    // Limpa o listener quando o componente for desmontado
    return () => unsubscribe();
  }, [navigate]);

  async function handleSair() {
    await signOut(auth);
    navigate("/");
  }

  if (carregando) {
    return (
      <div className="container">
        <div className="card">
          <p>Carregando...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Página Principal</h1>

        {erro && <p className="mensagem erro">{erro}</p>}

        {dadosUsuario && (
          <div className="dados-usuario">
            <p>
              <strong>Nome:</strong> {dadosUsuario.nome}
            </p>
            <p>
              <strong>Sobrenome:</strong> {dadosUsuario.sobrenome}
            </p>
            <p>
              <strong>Data de nascimento:</strong>{" "}
              {dadosUsuario.dataNascimento}
            </p>
          </div>
        )}

        <button onClick={handleSair}>Sair</button>
      </div>
    </div>
  );
}

export default Principal;
