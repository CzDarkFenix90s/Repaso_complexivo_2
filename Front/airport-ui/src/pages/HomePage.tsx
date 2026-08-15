import { Container, Paper, Typography, Stack } from "@mui/material";
import FlightTakeoffIcon from "@mui/icons-material/FlightTakeoff";

export default function HomePage() {
  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Stack direction="row" spacing={1} alignItems="center" sx={{ mb: 1 }}>
          <FlightTakeoffIcon color="primary" />
          <Typography variant="h5">Sistema de Control de Vuelos y Operaciones</Typography>
        </Stack>

        <Typography variant="body1" sx={{ mb: 2 }}>
          SPA React + TypeScript + MUI + Router para gestión aeroportuaria con backend Django REST + Mongo.
        </Typography>

        <Typography variant="body2" color="text.secondary">
          Flujo: Lista Vuelos (público) → Login → Admin (Panel) → CRUD Puertas / Vuelos.
        </Typography>
      </Paper>
    </Container>
  );
}