import { PDFDocument, PDFFont, StandardFonts, rgb } from 'pdf-lib';
import QRCode from 'qrcode';

const PAGINA_ANCHO = 612;
const PAGINA_ALTO = 792;

const CENTRO_X = PAGINA_ANCHO / 2;

const CENTRO_VERTICAL = 336.7;

const ANCHO_MAXIMO = 480;
const ALTO_DISPONIBLE = 50;

const TAMANO_MAXIMO = 40;
const TAMANO_MINIMO_UNA_LINEA = 20;
const TAMANO_MAXIMO_DOS_LINEAS = 22;
const TAMANO_MINIMO = 12;

const ALTURA_MAYUSCULAS = 0.716; // altura de las mayúsculas / tamaño
const INTERLINEADO = 1.12;

// QR de verificación: a la derecha del bloque "ATENTAMENTE", arriba de la
// firma. Las plantillas propias deben dejar libre este espacio.
const QR_TAMANO = 64;
const QR_X = 497; // borde izquierdo
const QR_ARRIBA = 516; // borde superior, medido desde arriba

export const MAXIMO_BYTES_PLANTILLA = 10 * 1024 * 1024;

const EQUIVALENCIAS: Record<string, string> = {
  Ł: 'L',
  Ŀ: 'L',
  Đ: 'D',
  Ħ: 'H',
  Ŧ: 'T',
};

function limpiarNombre(nombre: string, fuente: PDFFont): string {
  const permitidos = new Set(fuente.getCharacterSet());
  let salida = '';

  for (const letra of nombre.toLocaleUpperCase('es-MX').normalize('NFC')) {
    const codigo = letra.codePointAt(0)!;

    if (permitidos.has(codigo)) {
      salida += letra;
      continue;
    }

    const base =
      EQUIVALENCIAS[letra] ?? letra.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    if (base && [...base].every((c) => permitidos.has(c.codePointAt(0)!))) {
      salida += base;
    }
  }

  return salida.replace(/\s+/g, ' ').trim();
}

function dividirEnDos(palabras: string[], fuente: PDFFont): [string, string] {
  let mejor: [string, string] = [palabras.join(' '), ''];
  let menorAncho = Infinity;

  for (let i = 1; i < palabras.length; i++) {
    const a = palabras.slice(0, i).join(' ');
    const b = palabras.slice(i).join(' ');
    const ancho = Math.max(fuente.widthOfTextAtSize(a, 1), fuente.widthOfTextAtSize(b, 1));

    if (ancho < menorAncho) {
      menorAncho = ancho;
      mejor = [a, b];
    }
  }

  return mejor;
}

export async function generarConstanciaPdf(
  plantilla: Uint8Array,
  nombre: string,
  urlQr?: string,
): Promise<Uint8Array> {
  const pdf = await PDFDocument.load(plantilla);
  const pagina = pdf.getPage(0);
  const fuente = await pdf.embedFont(StandardFonts.HelveticaBold);

  const texto = limpiarNombre(nombre, fuente);
  if (!texto) {
    throw new Error('El participante no tiene un nombre válido para la constancia.');
  }

  const palabras = texto.split(' ');
  const anchoUnitario = fuente.widthOfTextAtSize(texto, 1);

  let tamano = Math.min(TAMANO_MAXIMO, ANCHO_MAXIMO / anchoUnitario);
  let renglones: string[] = [texto];

  if (tamano < TAMANO_MINIMO_UNA_LINEA && palabras.length > 1) {
    const [a, b] = dividirEnDos(palabras, fuente);
    const anchoMayor = Math.max(
      fuente.widthOfTextAtSize(a, 1),
      fuente.widthOfTextAtSize(b, 1),
    );

    const porAncho = ANCHO_MAXIMO / anchoMayor;
    const porAlto = ALTO_DISPONIBLE / (2 * INTERLINEADO);

    tamano = Math.min(TAMANO_MAXIMO_DOS_LINEAS, porAncho, porAlto);
    renglones = [a, b];
  }

  tamano = Math.max(TAMANO_MINIMO, Math.floor(tamano * 10) / 10);

  const separacion = tamano * INTERLINEADO;
  const altoMayusculas = tamano * ALTURA_MAYUSCULAS;

  const bloque = separacion * (renglones.length - 1);
  const primeraBase = CENTRO_VERTICAL - bloque / 2 + altoMayusculas / 2;

  renglones.forEach((renglon, i) => {
    const ancho = fuente.widthOfTextAtSize(renglon, tamano);
    const baseDesdeArriba = primeraBase + i * separacion;

    pagina.drawText(renglon, {
      x: CENTRO_X - ancho / 2,
      y: PAGINA_ALTO - baseDesdeArriba,
      size: tamano,
      font: fuente,
      color: rgb(0, 0, 0),
    });
  });

  if (urlQr) {
    const png = await QRCode.toBuffer(urlQr, {
      errorCorrectionLevel: 'M',
      margin: 1,
      width: 400,
    });
    const imagen = await pdf.embedPng(png);
    pagina.drawImage(imagen, {
      x: QR_X,
      y: PAGINA_ALTO - QR_ARRIBA - QR_TAMANO,
      width: QR_TAMANO,
      height: QR_TAMANO,
    });

    const fuenteTexto = await pdf.embedFont(StandardFonts.Helvetica);
    const leyenda = 'Verifica tu constancia';
    const tamanoLeyenda = 6.5;
    pagina.drawText(leyenda, {
      x: QR_X + QR_TAMANO / 2 - fuenteTexto.widthOfTextAtSize(leyenda, tamanoLeyenda) / 2,
      y: PAGINA_ALTO - QR_ARRIBA - QR_TAMANO - 8,
      size: tamanoLeyenda,
      font: fuenteTexto,
      color: rgb(0.35, 0.35, 0.35),
    });
  }

  return pdf.save();
}

export async function validarPlantillaPdf(bytes: Uint8Array): Promise<void> {
  if (bytes.length > MAXIMO_BYTES_PLANTILLA) {
    throw new Error('La plantilla no puede pesar más de 10 MB.');
  }

  const encabezado = Buffer.from(bytes.slice(0, 5)).toString('latin1');
  if (encabezado !== '%PDF-') {
    throw new Error('El archivo no es un PDF válido.');
  }

  let pdf: PDFDocument;
  try {
    pdf = await PDFDocument.load(bytes);
  } catch {
    throw new Error('No se pudo leer el PDF. Verifica que no esté dañado ni protegido con contraseña.');
  }

  if (pdf.getPageCount() !== 1) {
    throw new Error('La plantilla debe tener una sola página.');
  }

  const { width, height } = pdf.getPage(0).getSize();
  if (Math.abs(width - PAGINA_ANCHO) > 2 || Math.abs(height - PAGINA_ALTO) > 2) {
    throw new Error('La plantilla debe ser tamaño carta vertical (21.59 x 27.94 cm).');
  }
}