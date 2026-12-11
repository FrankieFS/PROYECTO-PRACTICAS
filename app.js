import express from 'express';
import path from 'path';
import morgan from 'morgan';
import cors from 'cors';
import UsuarioRouter from './src/routes/usuario.route.js';
import SupervisorRouter from './src/routes/supervisor.route.js';
import RegistroHorasRouter from './src/routes/registroHoras.route.js';
import AuthRouter from './src/routes/auth.route.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Aquí configuro mis middlewares para permitir peticiones desde React, leer JSON y ver logs HTTP
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Aquí expongo de forma estática la carpeta donde guardo las imágenes de evidencia
app.use('/uploads', express.static(path.resolve('uploads')));

// En este bloque registro las rutas principales de mi API REST
app.use('/api/usuarios', UsuarioRouter);
app.use('/api/supervisores', SupervisorRouter);
app.use('/api/registros', RegistroHorasRouter);
app.use('/api/auth', AuthRouter);

// Aquí levanto mi servidor Express en el puerto configurado
app.listen(PORT, () => {
  console.log(`El servidor está alojado en http://localhost:${PORT}`);
});
