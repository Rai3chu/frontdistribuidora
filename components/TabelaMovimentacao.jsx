import React from 'react';
import { 
  Table, TableBody, TableCell, TableHead, TableRow, Paper, Typography, Chip 
} from "@mui/material";

export default function TabelaMovimentacao({ movimentacoes }) {
  return (
    <Table>
      <TableHead>
        <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
          <TableCell><strong>Data/Hora</strong></TableCell>
          <TableCell><strong>Insumo</strong></TableCell>
          <TableCell><strong>Usuário</strong></TableCell>
          <TableCell align="center"><strong>Qtd</strong></TableCell>
          <TableCell><strong>Tipo</strong></TableCell>
          <TableCell><strong>Finalidade</strong></TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {movimentacoes.map((m) => (
          <TableRow key={m.id} hover>
            <TableCell>{new Date(m.dataHora).toLocaleString()}</TableCell>
            {/* Aqui assumimos que o Backend envia o objeto insumo/usuario ou os nomes */}
            <TableCell>{m.insumo?.nome || `ID: ${m.insumoId}`}</TableCell>
            <TableCell>{m.usuario?.nome || `ID: ${m.usuarioId}`}</TableCell>
            <TableCell align="center">{m.quantidade}</TableCell>
            <TableCell>
              <Chip 
                label={m.tipoMovimentacao || "N/A"} 
                size="small" 
                color={m.tipoMovimentacao === "SAIDA" ? "error" : "success"}
              />
            </TableCell>
            <TableCell>
              <Typography variant="body2"><strong>{m.finalidade}</strong></Typography>
              <Typography variant="caption" display="block">{m.observacao}</Typography>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}