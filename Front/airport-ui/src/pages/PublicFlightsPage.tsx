import { useEffect, useState } from "react";
import { Container, Paper, Typography, Button, Stack, Table, TableHead, TableRow, TableCell, TableBody, Chip } from "@mui/material";
import { type Flight, listFlightsPublicApi } from "../api/flights.api";

export default function PublicFlightsPage() {
  const [items, setItems] = useState<Flight[]>([]);
  const [error, setError] = useState("");

  const load = async () => {
    try {
      setError("");
      const data = await listFlightsPublicApi();
      setItems(data.results);
    } catch {
      setError("No se pudo cargar la lista de vuelos. ¿Backend encendido?");
    }
  };

  useEffect(() => { load(); }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "SCHEDULED": return "info";
      case "BOARDING": return "warning";
      case "DEPARTED": return "success";
      case "DELAYED": return "secondary";
      case "CANCELLED": return "error";
      default: return "default";
    }
  };

  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
          <Typography variant="h5">Panel de Vuelos (Público)</Typography>
          <Button variant="outlined" onClick={load}>Refrescar</Button>
        </Stack>

        {error && <Typography color="error" sx={{ mb: 2 }}>{error}</Typography>}

        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>N° Vuelo</TableCell>
              <TableCell>Destino</TableCell>
              <TableCell>Puerta</TableCell>
              <TableCell>Hora Salida</TableCell>
              <TableCell>Estado</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((f) => (
              <TableRow key={f.id}>
                <TableCell>{f.id}</TableCell>
                <TableCell><strong>{f.flight_number}</strong></TableCell>
                <TableCell>{f.destination}</TableCell>
                <TableCell>{f.gate_code ? `Puerta ${f.gate_code}` : `ID ${f.gate}`}</TableCell>
                <TableCell>{new Date(f.departure_time).toLocaleString()}</TableCell>
                <TableCell>
                  <Chip label={f.status} color={getStatusColor(f.status) as any} size="small" />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Paper>
    </Container>
  );
}