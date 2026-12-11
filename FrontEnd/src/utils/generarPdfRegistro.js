import { jsPDF } from 'jspdf';
import { API_ORIGIN } from '../services/api';
import { formatearFecha } from './sesion';

// Esta función auxiliar me ayuda a convertir la imagen de evidencia en DataURL para incrustarla en el PDF sin importar su formato
function cargarImagenComoDataUrl(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0);
        resolve({
          dataUrl: canvas.toDataURL('image/jpeg', 0.9),
          ancho: canvas.width,
          alto: canvas.height
        });
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

// Esta función limpia el nombre del estudiante para usarlo sin caracteres raros en el nombre del archivo PDF
function limpiarNombreArchivo(texto) {
  return String(texto || 'Estudiante')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_|_$/g, '');
}

// Este bloque me permite generar y descargar directamente un archivo PDF ordenado únicamente para registros aprobados
export async function generarPdfRegistro(registro, usuario) {
  if (!registro || (registro.estado || '').toLowerCase() !== 'aprobado') {
    return;
  }

  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const anchoPagina = doc.internal.pageSize.getWidth();
  const altoPagina = doc.internal.pageSize.getHeight();
  const margen = 18;
  const anchoContenido = anchoPagina - margen * 2;

  const nombreCompleto = usuario
    ? `${usuario.nombre || ''} ${usuario.apellido || ''}`.trim() || 'Estudiante'
    : 'Estudiante';
  const correo = usuario?.correo || 'Sin correo registrado';
  const metaDb = Number(usuario?.meta_horas);
  const metaHoras = Number.isInteger(metaDb) && metaDb > 0 ? metaDb : 240;
  const fechaActividad = formatearFecha(registro.fecha) || 'No especificada';
  const fechaEmision = new Date().toLocaleDateString('es-ES');
  const horasTexto = `${registro.horas} ${Number(registro.horas) === 1 ? 'hora' : 'horas'}`;

  // Aquí dibujo la franja superior institucional y el encabezado del documento
  doc.setFillColor(50, 101, 206);
  doc.rect(0, 0, anchoPagina, 8, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(50, 101, 206);
  doc.text('INSTITUTO SUPERIOR TECNOLÓGICO LICEO CRISTIANO', margen, 19);

  doc.setFontSize(15);
  doc.setTextColor(23, 40, 64);
  doc.text('COMPROBANTE DE PRÁCTICAS PREPROFESIONALES', margen, 27);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(102, 117, 138);
  doc.text('Registro individual de horas validadas y aprobadas', margen, 33);

  // Sello visual de estado APROBADO y datos de emisión a la derecha
  doc.setFillColor(199, 240, 211);
  doc.setDrawColor(134, 239, 172);
  doc.roundedRect(anchoPagina - margen - 34, 15, 34, 9, 2.5, 2.5, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(20, 83, 45);
  doc.text('APROBADO', anchoPagina - margen - 17, 20.8, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(102, 117, 138);
  doc.text(`Código: #${registro.id}`, anchoPagina - margen, 29.5, { align: 'right' });
  doc.text(`Emitido: ${fechaEmision}`, anchoPagina - margen, 34.5, { align: 'right' });

  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(margen, 40, anchoPagina - margen, 40);

  let y = 47;

  // Sección 1: Datos del estudiante organizados en una tarjeta limpia de dos columnas
  const lineasNombre = doc.splitTextToSize(nombreCompleto, 78);
  const lineasCorreo = doc.splitTextToSize(correo, 76);
  const altoFilaSuperior = Math.max(lineasNombre.length, lineasCorreo.length) * 5 + 9;
  const altoCardEstudiante = 10 + altoFilaSuperior + 16;

  doc.setDrawColor(203, 213, 225);
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(margen, y, anchoContenido, altoCardEstudiante, 3, 3, 'FD');

  doc.setFillColor(239, 246, 255);
  doc.roundedRect(margen, y, anchoContenido, 8.5, 3, 3, 'F');
  doc.rect(margen, y + 5, anchoContenido, 3.5, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(30, 58, 138);
  doc.text('1. DATOS DEL ESTUDIANTE', margen + 5, y + 5.8);

  const colIzq = margen + 5;
  const colDer = margen + anchoContenido / 2 + 4;
  let yContenido = y + 14;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(102, 117, 138);
  doc.text('Estudiante', colIzq, yContenido);
  doc.text('Correo institucional', colDer, yContenido);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(23, 40, 64);
  doc.text(lineasNombre, colIzq, yContenido + 5);
  doc.text(lineasCorreo, colDer, yContenido + 5);

  yContenido += altoFilaSuperior;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(102, 117, 138);
  doc.text('Meta de horas configurada', colIzq, yContenido);
  doc.text('Estado de validación', colDer, yContenido);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(23, 40, 64);
  doc.text(`${metaHoras} horas`, colIzq, yContenido + 5);
  doc.setTextColor(22, 163, 74);
  doc.text('Aprobado por supervisión', colDer, yContenido + 5);

  y += altoCardEstudiante + 8;

  // Sección 2: Barra de resumen rápido de la actividad en tres columnas
  const altoResumen = 20;
  const anchoCol = anchoContenido / 3;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margen, y, anchoContenido, altoResumen, 3, 3, 'FD');

  doc.line(margen + anchoCol, y + 3, margen + anchoCol, y + altoResumen - 3);
  doc.line(margen + anchoCol * 2, y + 3, margen + anchoCol * 2, y + altoResumen - 3);

  const columnasResumen = [
    { titulo: 'FECHA DE LA ACTIVIDAD', valor: fechaActividad },
    { titulo: 'HORAS APROBADAS', valor: horasTexto },
    { titulo: 'CÓDIGO DE REGISTRO', valor: `#${registro.id}` }
  ];

  columnasResumen.forEach((col, indice) => {
    const centroX = margen + anchoCol * indice + anchoCol / 2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(102, 117, 138);
    doc.text(col.titulo, centroX, y + 7.5, { align: 'center' });

    doc.setFontSize(11);
    doc.setTextColor(23, 40, 64);
    doc.text(col.valor, centroX, y + 14.8, { align: 'center' });
  });

  y += altoResumen + 8;

  // Sección 3: Escrito completo de las actividades realizadas con ajuste automático de líneas y páginas
  const lineasDescripcion = doc.splitTextToSize(
    String(registro.descripcion || 'Sin descripción registrada.'),
    anchoContenido - 10
  );
  const altoLinea = 5.4;

  doc.setFillColor(239, 246, 255);
  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margen, y, anchoContenido, 8.5, 2, 2, 'FD');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(30, 58, 138);
  doc.text('2. DETALLE DE ACTIVIDADES REALIZADAS', margen + 5, y + 5.8);
  y += 12;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(23, 40, 64);

  let inicioBloque = y - 3.5;
  lineasDescripcion.forEach((linea) => {
    if (y > altoPagina - 32) {
      doc.setDrawColor(203, 213, 225);
      doc.roundedRect(margen, inicioBloque, anchoContenido, y - inicioBloque + 2, 2, 2, 'S');
      doc.addPage();
      y = 24;
      inicioBloque = y - 4;
    }
    doc.text(linea, margen + 5, y + 1.5);
    y += altoLinea;
  });

  doc.setDrawColor(203, 213, 225);
  doc.roundedRect(margen, inicioBloque, anchoContenido, Math.max(18, y - inicioBloque + 4), 2, 2, 'S');
  y = Math.max(inicioBloque + 18, y + 4) + 8;

  // Sección 4 (opcional): Si el registro incluye imagen de evidencia, la incrusto de forma ordenada en el PDF
  if (registro.evidenciaUrl) {
    const imagenCargada = await cargarImagenComoDataUrl(`${API_ORIGIN}${registro.evidenciaUrl}`);
    if (imagenCargada) {
      const maxAnchoImg = 105;
      const maxAltoImg = 58;
      const ratio = Math.min(maxAnchoImg / imagenCargada.ancho, maxAltoImg / imagenCargada.alto, 1);
      const anchoImg = imagenCargada.ancho * ratio;
      const altoImg = imagenCargada.alto * ratio;
      const altoCajaImg = altoImg + 18;

      if (y + altoCajaImg > altoPagina - 48) {
        doc.addPage();
        y = 22;
      }

      doc.setDrawColor(203, 213, 225);
      doc.setFillColor(255, 255, 255);
      doc.roundedRect(margen, y, anchoContenido, altoCajaImg, 3, 3, 'FD');

      doc.setFillColor(239, 246, 255);
      doc.roundedRect(margen, y, anchoContenido, 8.5, 3, 3, 'F');
      doc.rect(margen, y + 5, anchoContenido, 3.5, 'F');

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9);
      doc.setTextColor(30, 58, 138);
      doc.text('3. EVIDENCIA FOTOGRÁFICA ADJUNTA', margen + 5, y + 5.8);

      const xImg = margen + (anchoContenido - anchoImg) / 2;
      doc.addImage(imagenCargada.dataUrl, 'JPEG', xImg, y + 11.5, anchoImg, altoImg);

      if (registro.evidenciaNombre) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(102, 117, 138);
        doc.text(`Archivo: ${registro.evidenciaNombre}`, anchoPagina / 2, y + altoCajaImg - 2.5, {
          align: 'center'
        });
      }

      y += altoCajaImg + 10;
    }
  }

  // Sección de firmas al final del comprobante
  if (y > altoPagina - 55) {
    doc.addPage();
    y = 40;
  }

  const yFirmas = Math.max(y + 20, altoPagina - 48);
  doc.setDrawColor(71, 85, 105);
  doc.setLineWidth(0.35);
  doc.line(margen + 6, yFirmas, margen + 78, yFirmas);
  doc.line(anchoPagina - margen - 78, yFirmas, anchoPagina - margen - 6, yFirmas);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(23, 40, 64);
  doc.text(nombreCompleto, margen + 42, yFirmas + 5.5, { align: 'center' });
  doc.text('Supervisor de Prácticas', anchoPagina - margen - 42, yFirmas + 5.5, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(102, 117, 138);
  doc.text('Firma del Estudiante', margen + 42, yFirmas + 10.5, { align: 'center' });
  doc.text('Firma y Sello de Aprobación', anchoPagina - margen - 42, yFirmas + 10.5, { align: 'center' });

  // Aquí coloco el pie de página institucional y el número de página en todas las hojas generadas
  const totalPaginas = doc.getNumberOfPages();
  for (let i = 1; i <= totalPaginas; i += 1) {
    doc.setPage(i);
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.3);
    doc.line(margen, altoPagina - 15, anchoPagina - margen, altoPagina - 15);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(102, 117, 138);
    doc.text(
      `Sistema de Prácticas Preprofesionales · ISTLC · Generado el ${fechaEmision}`,
      margen,
      altoPagina - 10
    );
    doc.text(`Página ${i} de ${totalPaginas}`, anchoPagina - margen, altoPagina - 10, {
      align: 'right'
    });
  }

  // Con esta línea descargo directamente el archivo .pdf en el equipo del usuario sin abrir diálogo de impresión
  const nombreArchivo = `Comprobante_Practicas_${limpiarNombreArchivo(nombreCompleto)}_Reg${registro.id}.pdf`;
  doc.save(nombreArchivo);
}
