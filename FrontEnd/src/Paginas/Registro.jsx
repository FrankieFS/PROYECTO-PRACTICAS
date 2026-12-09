import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import { Box, Typography, TextField, Button, MenuItem, Paper } from '@mui/material';

export default function Registro() {
  const navigate = useNavigate(); // Para redirigir al login tras registrarse
  const [formData, setFormData] = useState({
    nombre: '',
    apellido: '',
    correo: '',
    password: '',
    fecha_nacimiento: '2000-01-01', // Valor por defecto
    tipo: 'usuario' // 'usuario' o 'supervisor'
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const registrar = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const endpoint = formData.tipo === 'usuario' ? 'usuarios' : 'supervisores';
      await axios.post(`http://localhost:3000/api/${endpoint}`, formData);
      
      alert('¡Registro exitoso! Ahora puedes iniciar sesión.');
      navigate('/login'); // Lo enviamos al login
    } catch (error) {
      console.error(error);
      alert('Error al registrar. Revisa la consola.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', bgcolor: 'var(--bg-page)', p: 3 }}>
      <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: '500px', borderRadius: 4 }}>
        <Typography variant="h5" sx={{ mb: 3, fontWeight: 'bold', textAlign: 'center' }}>Crear Cuenta</Typography>
        
        <form onSubmit={registrar} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <TextField label="Nombre" name="nombre" onChange={handleChange} required fullWidth />
          <TextField label="Apellido" name="apellido" onChange={handleChange} required fullWidth />
          <TextField label="Correo Institucional" type="email" name="correo" onChange={handleChange} required fullWidth />
          <TextField label="Contraseña" type="password" name="password" onChange={handleChange} required fullWidth />
          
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