import fs from 'fs';
import path from 'path';
import multer from 'multer';

// Aquí defino la carpeta donde guardaré las imágenes de evidencia que suban los estudiantes
const CARPETA_UPLOADS = path.resolve('uploads');
fs.mkdirSync(CARPETA_UPLOADS, { recursive: true });

// Con este bloque configuro el almacenamiento en disco y un nombre único para cada imagen
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => {
    cb(null, CARPETA_UPLOADS);
  },
  filename: (_req, file, cb) => {
    const extension = path.extname(file.originalname).toLowerCase() || '.png';
    const nombreUnico = `evidencia-${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`;
    cb(null, nombreUnico);
  }
});

// Aquí filtro los archivos para aceptar únicamente imágenes válidas y limitar el tamaño a 5 MB
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype && file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Solo se permiten archivos de imagen (JPG, PNG, WEBP, etc.)'));
    }
  }
});

// Este middleware me ayuda a procesar la imagen opcional del campo "evidencia" y responder errores claros si falla
export const subirEvidencia = (req, res, next) => {
  upload.single('evidencia')(req, res, (err) => {
    if (!err) return next();

    if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ error: 'La imagen supera el tamaño máximo permitido de 5 MB' });
    }
    return res.status(400).json({ error: err.message || 'Error al subir la imagen de evidencia' });
  });
};
