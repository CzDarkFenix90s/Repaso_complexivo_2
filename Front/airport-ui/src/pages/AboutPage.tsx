import { Container, Paper, Typography, List, ListItem, ListItemText } from "@mui/material";

export default function AboutPage() {
  return (
    <Container sx={{ mt: 3 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Acerca del Sistema</Typography>

        <Typography variant="body1" sx={{ mb: 2 }}>
          Endpoints utilizados en esta interfaz:
        </Typography>

        <List dense>
          <ListItem><ListItemText primary="GET /api/flights/ (público, vuelos paginados)" /></ListItem>
          <ListItem><ListItemText primary="POST /api/auth/login/ (autenticación JWT)" /></ListItem>
          <ListItem><ListItemText primary="CRUD /api/gates/ (administración de puertas de embarque)" /></ListItem>
          <ListItem><ListItemText primary="CRUD /api/flights/ (gestión de vuelos e integración a MongoDB)" /></ListItem>
        </List>

        <Typography variant="body2" color="text.secondary">
          Base URL configurada: VITE_API_BASE_URL.
        </Typography>
      </Paper>
    </Container>
  );
}