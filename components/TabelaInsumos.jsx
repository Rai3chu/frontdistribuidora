import React from 'react';
import { 
  Table, TableBody, TableCell, TableHead, TableRow, IconButton, Typography 
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete"; // Novo ícone

export default function TabelaInsumos({ dados, onEdit, onDelete, isAdmin }) {
  return (
    <Table>
      <TableHead>
        <TableRow sx={{ backgroundColor: "#f5f5f5" }}>
          <TableCell><strong>Nome</strong></TableCell>
          <TableCell><strong>Categoria</strong></TableCell>
          <TableCell align="center"><strong>Qtd Atual</strong></TableCell>
          <TableCell align="center"><strong>Est. Mínimo</strong></TableCell>
          <TableCell><strong>Validade</strong></TableCell>
          {isAdmin && <TableCell align="right"><strong>Ações</strong></TableCell>}
        </TableRow>
      </TableHead>
      <TableBody>
        {dados.map((row) => (
          <TableRow key={row.id} hover>
            <TableCell>{row.nome}</TableCell>
            <TableCell>{row.categoria}</TableCell>
            <TableCell align="center">
              <Typography color={row.quantidadeAtual <= row.estoqueMinimo ? "error" : "inherit"}>
                {row.quantidadeAtual}
              </Typography>
            </TableCell>
            <TableCell align="center">{row.estoqueMinimo}</TableCell>
            <TableCell>{row.dataValidade || "-"}</TableCell>
            {isAdmin && (
              <TableCell align="right">
                <IconButton onClick={() => onEdit(row)} color="primary" size="small" title="Editar">
                  <EditIcon />
                </IconButton>
                <IconButton onClick={() => onDelete(row.id)} color="error" size="small" title="Excluir">
                  <DeleteIcon />
                </IconButton>
              </TableCell>
            )}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}