import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import { Box, Typography, TextField, Button, Paper } from '@mui/material';

export default function Login() {
  const navigate = useNavigate();
  const [correo, setCorreo] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const iniciarSesion = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Aquí haremos una petición a un nuevo endpoint que crearemos en el backend
      const respuesta = await axios.post('http://localhost:3000/api/auth/login', {
        correo,
        password
      });

      // Guardamos los datos del usuario en el LocalStorage para usarlos en toda la app
      localStorage.setItem('usuario', JSON.stringify(respuesta.data.usuario));
      localStorage.setItem('rol', respuesta.data.rol);

      alert(`Bienvenido ${respuesta.data.usuario.nombre}`);
      navigate('/registro-horas'); // Lo enviamos a la página de horas
    } catch (error) {
      console.error(error);
      alert('Correo o contraseña incorrectos.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', bgcolor: 'var(--bg-page)', p: 3 }}>
      <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: '400px', borderRadius: 4 }}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', textAlign: 'center' }}>Iniciar Sesión</Typography>
        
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