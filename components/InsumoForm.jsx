import { TextField, Button, Stack } from "@mui/material";
import { useState, useEffect } from "react";

export default function InsumoForm({ onSave, dados }) {
  // Mantemos sua lógica de objeto único (mais limpo para muitos campos)
  const [form, setForm] = useState({
    nome: "",
    quantidade: "",
    minimo: ""
  });

  useEffect(() => {
    // Se estiver editando, carrega os dados; se não, limpa o form
    if (dados) {
      setForm(dados);
    } else {
      setForm({ nome: "", quantidade: "", minimo: "" });
    }
  }, [dados]);

  const handleChange = (e) => {
    // Sua lógica dinâmica: identifica o campo pelo atributo "name"
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    /* O Stack resolve o problema do espaçamento sem você perder nada */
    <Stack spacing={3} sx={{ mt: 1 }}>
      <TextField 
        name="nome" 
        label="Nome do Insumo" 
        fullWidth 
        onChange={handleChange} 
        value={form.nome} 
      />
      
      <TextField 
        name="quantidade" 
        label="Quantidade Atual" 
        type="number" 
        fullWidth 
        onChange={handleChange} 
        value={form.quantidade} 
      />
      
      <TextField 
        name="minimo" 
        label="Estoque Mínimo" 
        type="number" 
        fullWidth 
        onChange={handleChange} 
        value={form.minimo} 
      />

      <Button 
        onClick={() => onSave(form)} 
        variant="contained" 
        size="large"
        sx={{ fontWeight: 'bold', height: '50px' }}
      >
        {dados ? "Salvar Alterações" : "Cadastrar Insumo"}
      </Button>
    </Stack>
  );
}