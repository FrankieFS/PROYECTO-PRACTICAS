import { PrismaClient } from '../generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';

// Aquí configuro el adaptador de PostgreSQL usando mi variable DATABASE_URL del archivo .env
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL
});

// Esta instancia de Prisma me permite realizar todas las consultas a mi base de datos
const prisma = new PrismaClient({ adapter });

export default prisma;
