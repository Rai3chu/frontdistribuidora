import { 
  Container, TextField, Button, Typography, Box, 
  Link, Alert, FormControl, InputLabel, Select, MenuItem 
} from "@mui/material";
import { useState } from "react";
import { useNavigate, Link as RouterLink } from "react-router-dom";

export default function CadastroUsuario() {
  // 1. Adicionamos 'login' e 'perfil' ao estado inicial
  const [form, setForm] = useState({ 
    nome: "", 
    email: "", // Usaremos este valor para preencher o 'login'
    senha: "",
    perfil: "" 
  });
  
  const [mensagem, setMensagem] = useState({ tipo: "", texto: "" });
  const navigate = useNavigate();

  const handleCadastro = async () => {
  setMensagem({ tipo: "", texto: "" }); // Limpa mensagens anteriores

  // 1. Criamos o objeto "tradutor" para bater com o Java (DTO/Model)
  const dadosParaEnviar = {
    nome: form.nome,
    login: form.email,  // Transforma 'email' em 'login' para o Spring
    senha: form.senha,
    perfil: form.perfil  // Pega o valor selecionado no Select do formulário
  };

  try {
    const response = await fetch("http://localhost:8080/usuarios", { 
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dadosParaEnviar), // ENVIAMOS O OBJETO TRADUZIDO
    });

    if (response.ok) {
      setMensagem({ tipo: "success", texto: "Cadastro realizado com sucesso!" });
      setTimeout(() => navigate("/"), 2000);
    } else {
      const data = await response.json();
      setMensagem({ tipo: "error", texto: data.message || "Erro ao cadastrar." });
    }
  } catch (err) {
    setMensagem({ tipo: "error", texto: "Erro de conexão com o servidor (Porta 8080)." });
  }
};

  return (
    <Box sx={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "100vh", bgcolor: "#f0f2f5" }}>
      <Container maxWidth="xs" sx={{ p: 4, bgcolor: "white", borderRadius: 3, boxShadow: 3 }}>
        <Typography variant="h5" mb={3} textAlign="center" fontWeight="700">Criar Conta</Typography>

        {mensagem.texto && <Alert severity={mensagem.tipo} sx={{ mb: 2 }}>{mensagem.texto}</Alert>}

        <TextField 
          fullWidth label="Nome" sx={{ mb: 2 }} 
          onChange={e => setForm({...form, nome: e.target.value})} 
        />
        
        <TextField 
          fullWidth label="Email (será seu login)" sx={{ mb: 2 }} 
          onChange={e => setForm({...form, email: e.target.value})} 
        />

        {/* 3. Novo campo de seleção de Perfil */}
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Perfil</InputLabel>
          <Select
            value={form.perfil}
            label="Perfil"
            onChange={e => setForm({...form, perfil: e.target.value})}
          >
            <MenuItem value="ADMIN">Administrador</MenuItem>
            <MenuItem value="USER">Usuário Comum</MenuItem>
            <MenuItem value="GESTOR">Gestor</MenuItem>
          </Select>
        </FormControl>

        <TextField 
          fullWidth label="Senha" type="password" sx={{ mb: 3 }} 
          onChange={e => setForm({...form, senha: e.target.value})} 
        />

        <Button 
          fullWidth variant="contained" color="primary" size="large" 
          onClick={handleCadastro} sx={{ mb: 2 }}
        >
          Cadastrar
        </Button>

        <Link component={RouterLink} to="/" sx={{ display: "block", textAlign: "center", textDecoration: "none" }}>
          Voltar para o Login
        </Link>
      </Container>
    </Box>
  );
}