import { useState, useEffect } from "react";
import { 
  Container, Typography, Box, Stack, Button, Paper, 
  Dialog, DialogTitle, DialogContent, TextField, DialogActions, Grid 
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import LogoutIcon from "@mui/icons-material/Logout";
import HistoryIcon from "@mui/icons-material/History"; // Ícone de histórico
import InventoryIcon from "@mui/icons-material/Inventory"; // Ícone de estoque
import { useNavigate } from "react-router-dom";
import TabelaInsumos from "../components/TabelaInsumos";
import TabelaMovimentacao from "../components/TabelaMovimentacao"; // Importe a nova tabela

export default function Insumos() {
  const [dados, setDados] = useState([]);
  const [movimentacoes, setMovimentacoes] = useState([]); // Estado para movimentações
  const [verHistorico, setVerHistorico] = useState(false); // Alternar entre tabelas
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const [editando, setEditando] = useState(null);
  const navigate = useNavigate();
  
  const [form, setForm] = useState({
    nome: "", quantidadeAtual: "", estoqueMinimo: "", categoria: "",
    descricao: "", dataValidade: "", material: "", tamanho: "",
    capacidade: "", tipoAgulha: ""
  });

  useEffect(() => {
    const loggedUser = JSON.parse(localStorage.getItem("user"));
    if (!loggedUser) {
      navigate("/");
    } else {
      setUser(loggedUser);
      carregarInsumos();
      carregarMovimentacoes();
    }
  }, [navigate]);

  const carregarInsumos = async () => {
    try {
      const response = await fetch("http://localhost:8080/insumos");
      const data = await response.json();
      setDados(data);
    } catch (err) { console.error(err); }
  };

  const carregarMovimentacoes = async () => {
    try {
      const response = await fetch("http://localhost:8080/movimentacoes");
      const data = await response.json();
      setMovimentacoes(data);
    } catch (err) { console.error(err); }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  const podeEditar = user?.perfil === "ADMIN" || user?.perfil === "GESTOR";

  // ... (suas funções handleSave, handleEdit e handleDelete continuam iguais)
  const handleSave = async () => { /* seu código handleSave anterior */ };
  const handleEdit = (insumo) => { setEditando(insumo); setForm(insumo); setOpen(true); };
  const handleDelete = async (id) => { /* seu código handleDelete anterior */ };

  return (
    <Box sx={{ backgroundColor: "#f4f6f8", minHeight: "100vh", py: 4 }}>
      <Container maxWidth="lg">
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
          <Box>
            <Typography variant="h4" fontWeight="700">
              {verHistorico ? "Histórico de Movimentações" : "Gestão de Insumos"}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Usuário: <strong>{user?.nome}</strong> ({user?.perfil})
            </Typography>
          </Box>

          <Stack direction="row" spacing={2}>
            {/* BOTÃO PARA ALTERNAR ENTRE ESTOQUE E HISTÓRICO */}
            <Button 
              variant="outlined" 
              startIcon={verHistorico ? <InventoryIcon /> : <HistoryIcon />}
              onClick={() => setVerHistorico(!verHistorico)}
            >
              {verHistorico ? "Ver Estoque" : "Ver Movimentações"}
            </Button>

            <Button variant="outlined" color="error" startIcon={<LogoutIcon />} onClick={handleLogout}>Sair</Button>
            
            {podeEditar && !verHistorico && (
              <Button variant="contained" startIcon={<AddIcon />} onClick={() => { setEditando(null); setOpen(true); }}>
                Novo Insumo
              </Button>
            )}
          </Stack>
        </Stack>

        <Paper sx={{ p: 3, borderRadius: 3 }}>
          {verHistorico ? (
            <TabelaMovimentacao movimentacoes={movimentacoes} />
          ) : (
            <TabelaInsumos 
              dados={dados} 
              onEdit={handleEdit} 
              onDelete={handleDelete} 
              isAdmin={podeEditar} 
            />
          )}
        </Paper>

        {/* ... (Seu Dialog de cadastro continua aqui igual) ... */}
      </Container>
    </Box>
  );
}