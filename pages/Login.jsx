import { Container, TextField, Button, Typography, Box, Link, Alert } from "@mui/material";
import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState(""); // Para mostrar erros do backend
  const navigate = useNavigate();

const handleLogin = async () => {
  setErro(""); 

  try {
    // 1. A URL deve bater com o @RequestMapping("/auth") + @PostMapping("/login")
    // 2. A porta deve ser 8080 (conforme seu application.properties)
    const response = await fetch("http://localhost:8080/auth/login", {
      method: "POST",
      headers: { 
        "Content-Type": "application/json" 
      },
      // Os nomes das chaves (email e senha) devem ser IGUAIS aos atributos do seu LoginDTO.java
      body: JSON.stringify({ 
        login: email, 
        senha: senha 
      }),
    });

    if (response.ok) {
      const usuarioLogado = await response.json();
      
      // Salva no localStorage para manter a sessão
      localStorage.setItem("user", JSON.stringify(usuarioLogado));
      
      alert("Login realizado com sucesso!");
      navigate("/insumos");
    } else {
      // Se o Spring retornar erro (ex: 401 Unauthorized)
      setErro("Usuário ou senha inválidos.");
    }
  } catch (err) {
    setErro("Não foi possível conectar ao servidor Spring (Porta 8080).");
  }
};
  return (
    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", bgcolor: "#f0f2f5" }}>
      <Container maxWidth="xs" sx={{ p: 4, bgcolor: "white", borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h4" mb={3} textAlign="center" fontWeight="700">Login</Typography>

        {erro && <Alert severity="error" sx={{ mb: 2 }}>{erro}</Alert>}

        <TextField fullWidth label="Email" sx={{ mb: 2 }} onChange={e => setEmail(e.target.value)} />
        <TextField fullWidth label="Senha" type="password" sx={{ mb: 3 }} onChange={e => setSenha(e.target.value)} />

        <Button fullWidth variant="contained" size="large" onClick={handleLogin} sx={{ mb: 2 }}>
          Entrar
        </Button>

        <Typography variant="body2" textAlign="center">
          Não tem uma conta?{" "}
          <Link component={RouterLink} to="/cadastro" sx={{ fontWeight: "bold", textDecoration: "none" }}>
            Cadastre-se aqui
          </Link>
        </Typography>
      </Container>
    </Box>
  );
}