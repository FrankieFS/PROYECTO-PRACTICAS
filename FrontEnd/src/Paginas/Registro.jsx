import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Box, Typography, TextField, Button, MenuItem, Paper } from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import api from '../services/api';

export default function Registro() {
  const navigate = useNavigate();

  // Aquí guardo los datos que el usuario va escribiendo en el formulario de registro
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    correo: '',
    password: '',
    fecha_nacimiento: '',
    tipo: 'usuario'
  });
  const [loading, setLoading] = useState(false);

  // Esta función me ayuda a actualizar dinámicamente cada campo del formulario
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Este bloque me permite enviar el nuevo usuario o supervisor a mi backend para guardarlo en PostgreSQL
  const registrar = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const endpoint = formData.tipo === 'usuario' ? '/usuarios' : '/supervisores';
      await api.post(endpoint, { ...formData, correo: formData.correo.trim() });

      alert('¡Registro exitoso! Ahora puedes iniciar sesión.');
      navigate('/login');
    } catch (error) {
      console.error(error);
      alert(error.response?.data?.error || 'Error al registrar. Revisa la consola.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', bgcolor: 'var(--bg-page)', p: 3 }}>
      <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: '500px', borderRadius: 4 }}>
        <Button component={Link} to="/" startIcon={<ArrowBack />} sx={{ mb: 2, color: 'var(--brand-primary)', textTransform: 'none', px: 0 }}>
          Volver
        </Button>

        <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', textAlign: 'center' }}>
          Crear Cuenta
        </Typography>

        <form onSubmit={registrar} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <TextField label="Nombre" name="nombre" value={formData.nombre} onChange={handleChange} required fullWidth />
          <TextField label="Apellido" name="apellido" value={formData.apellido} onChange={handleChange} required fullWidth />
          <TextField label="Correo Institucional" type="email" name="correo" value={formData.correo} onChange={handleChange} required fullWidth />
          <TextField label="Fecha de nacimiento" type="date" name="fecha_nacimiento" value={formData.fecha_nacimiento} onChange={handleChange} slotProps={{ inputLabel: { shrink: true } }} fullWidth />
          <TextField label="Contraseña" type="password" name="password" value={formData.password} onChange={handleChange} required fullWidth />

          <TextField select label="Tipo de Usuario" name="tipo" value={formData.tipo} onChange={handleChange} fullWidth>
            <MenuItem value="usuario">Alumno</MenuItem>
            <MenuItem value="supervisor">Supervisor</MenuItem>
          </TextField>

          <Button type="submit" variant="contained" disabled={loading} sx={{ mt: 2, bgcolor: 'var(--brand-primary)', py: 1.5 }}>
            {loading ? 'Registrando...' : 'Registrarse'}
          </Button>

          <Link to="/login" style={{ textAlign: 'center', color: 'var(--brand-primary)', marginTop: '10px' }}>
            ¿Ya tienes cuenta? Inicia sesión
          </Link>
        </form>
      </Paper>
    </Box>
  );
}
