import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, Button, Paper } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import api from '../services/api';
import { useNotificacion } from '../utils/notificacion';

export default function Login() {
  const navigate = useNavigate();
  // Uso mi hook global de notificaciones para mostrar mensajes flotantes (Snackbar) en lugar de alert()
  const { mostrarNotificacion } = useNotificacion();
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  // Este bloque me permite validar las credenciales contra mi backend y guardar la sesión en localStorage
  const iniciarSesion = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Envío correo y contraseña al endpoint /api/auth/login (que busca tanto en alumnos como en supervisores)
      const { data } = await api.post('/auth/login', { correo: correo.trim(), password });

      // Guardo el usuario y su rol en localStorage para mantener mi sesión activa en las rutas privadas
      localStorage.setItem('usuario', JSON.stringify(data.usuario));
      localStorage.setItem('rol', data.rol);

      mostrarNotificacion(`Bienvenido, ${data.usuario.nombre}`, 'success');
      // Redirijo automáticamente al panel correspondiente según el rol devuelto por mi backend
      navigate((data.rol || '').toLowerCase() === 'supervisor' ? '/supervisor/inicio' : '/dashboard');
    } catch (error) {
      console.error(error);
      mostrarNotificacion(error.response?.data?.error || 'Correo o contraseña incorrectos.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', bgcolor: 'var(--bg-page)', p: 3 }}>
      <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: '400px', borderRadius: 4 }}>
        <Button component={Link} to="/" startIcon={<ArrowBack />} sx={{ mb: 2, color: 'var(--brand-primary)', px: 0 }}>
          Volver
        </Button>

        <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', textAlign: 'center' }}>
          Iniciar Sesión
        </Typography>

        <form onSubmit={iniciarSesion} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <TextField label="Correo Institucional" type="email" value={correo} onChange={(e) => setCorreo(e.target.value)} required fullWidth />
          <TextField label="Contraseña" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required fullWidth />

          <Button type="submit" variant="contained" disabled={loading} sx={{ mt: 2, bgcolor: 'var(--brand-primary)', py: 1.5 }}>
            {loading ? 'Ingresando...' : 'Ingresar'}
          </Button>

          <Link to="/registro" style={{ textAlign: 'center', color: 'var(--brand-primary)', marginTop: '10px' }}>
            ¿No tienes cuenta? Regístrate aquí
          </Link>
        </form>
      </Paper>
    </Box>
  );
}
