import express from 'express';
import morgan from 'morgan';
import cors from 'cors';
import UsuarioRouter from './src/routes/usuario.route.js';
import SupervisorRouter from './src/routes/supervisor.route.js';
import RegistroHorasRouter from './src/routes/registroHoras.route.js';
import AuthRouter from './src/routes/auth.route.js';


const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());  // Esto me servirá como un intermediario para que el front pueda hacer peticiones al back, ya que el front y el back están en puertos diferentes.
app.use(express.json())
app.use(morgan('dev')); // para las peticiones HTTP


app.use('/api/usuarios', UsuarioRouter)
app.use('/api/supervisores', SupervisorRouter)
app.use('/api/registros', RegistroHorasRouter)
app.use('/api/auth', AuthRouter);


app.listen(PORT, () => {
  console.log(`El servidor está alojado en Http://localhost:${PORT}`);
});





/*
ESTA ERA LA LÓGICA QUE ME PERMITÍA SERVIR EL FRONTEND DESDE EL BACKEND, PERO AHORA USARÉ REACT EN LUGAR DE HTML

import path from 'path'; 
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());

app.use(express.static(path.join(__dirname, 'Frontend')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'Frontend', 'index.html'));
});

*/