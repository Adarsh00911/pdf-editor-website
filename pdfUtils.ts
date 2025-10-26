import * as pdfjsLib from 'pdfjs-dist';
import type { PDFDocumentProxy, PDFPageProxy } from 'pdfjs-dist/types/src/display/api';
import { PDFDocument, rgb, StandardFonts } from 'pdf-lib';

pdfjsLib.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjsLib.version}/pdf.worker.min.js`;

export interface TextOverlay {
  id: string;
  text: string;
  x: number;
  y: number;
  page: number;
  fontSize: number;
  fontFamily: string;
  color: string;
  alignment: 'left' | 'center' | 'right';
}

export async function loadPDF(file: File): Promise<PDFDocumentProxy> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  return await loadingTask.promise;
}

export async function renderPageToCanvas(
  pdf: PDFDocumentProxy,
  pageNumber: number,
  canvas: HTMLCanvasElement,
  scale: number = 1
): Promise<void> {
  const page: PDFPageProxy = await pdf.getPage(pageNumber);
  const viewport = page.getViewport({ scale });
  
  const context = canvas.getContext('2d');
  if (!context) throw new Error('Could not get canvas context');
  
  canvas.width = viewport.width;
  canvas.height = viewport.height;
  
  const renderContext = {
    canvasContext: context,
    viewport: viewport,
    canvas: canvas,
  };
  
  await page.render(renderContext).promise;
}

function mapFontToCanvas(fontFamily: string): string {
  switch (fontFamily) {
    case 'Helvetica':
      return 'Arial, sans-serif';
    case 'Helvetica-Bold':
      return 'Arial, sans-serif';
    case 'Times-Roman':
      return 'Times New Roman, serif';
    case 'Times-Bold':
      return 'Times New Roman, serif';
    case 'Courier':
      return 'Courier New, monospace';
    case 'Courier-Bold':
      return 'Courier New, monospace';
    default:
      return 'Arial, sans-serif';
  }
}

function getFontWeight(fontFamily: string): string {
  return fontFamily.includes('Bold') ? 'bold' : 'normal';
}

export function drawTextOverlay(
  canvas: HTMLCanvasElement,
  overlay: TextOverlay,
  scale: number = 1
): void {
  const context = canvas.getContext('2d');
  if (!context) return;
  
  const fontSize = overlay.fontSize * scale;
  const fontWeight = getFontWeight(overlay.fontFamily);
  const fontFace = mapFontToCanvas(overlay.fontFamily);
  context.font = `${fontWeight} ${fontSize}px ${fontFace}`;
  context.fillStyle = overlay.color;
  
  const x = overlay.x * scale;
  const y = overlay.y * scale;
  
  switch (overlay.alignment) {
    case 'center':
      context.textAlign = 'center';
      break;
    case 'right':
      context.textAlign = 'right';
      break;
    default:
      context.textAlign = 'left';
  }
  
  context.fillText(overlay.text, x, y);
}

function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16) / 255,
        g: parseInt(result[2], 16) / 255,
        b: parseInt(result[3], 16) / 255,
      }
    : { r: 0, g: 0, b: 0 };
}

function mapFontToStandard(fontFamily: string): typeof StandardFonts[keyof typeof StandardFonts] {
  switch (fontFamily) {
    case 'Helvetica':
      return StandardFonts.Helvetica;
    case 'Helvetica-Bold':
      return StandardFonts.HelveticaBold;
    case 'Times-Roman':
      return StandardFonts.TimesRoman;
    case 'Times-Bold':
      return StandardFonts.TimesRomanBold;
    case 'Courier':
      return StandardFonts.Courier;
    case 'Courier-Bold':
      return StandardFonts.CourierBold;
    default:
      return StandardFonts.Helvetica;
  }
}

export async function generateModifiedPDF(
  originalFile: File,
  overlays: TextOverlay[]
): Promise<Uint8Array> {
  const arrayBuffer = await originalFile.arrayBuffer();
  const pdfDoc = await PDFDocument.load(arrayBuffer);
  
  const fontCache = new Map<string, any>();
  
  for (const overlay of overlays) {
    const pages = pdfDoc.getPages();
    const page = pages[overlay.page - 1];
    
    if (!page) continue;
    
    const { height } = page.getSize();
    const color = hexToRgb(overlay.color);
    
    let font = fontCache.get(overlay.fontFamily);
    if (!font) {
      const standardFont = mapFontToStandard(overlay.fontFamily);
      font = await pdfDoc.embedFont(standardFont);
      fontCache.set(overlay.fontFamily, font);
    }
    
    let xPosition = overlay.x;
    if (overlay.alignment === 'center') {
      const textWidth = font.widthOfTextAtSize(overlay.text, overlay.fontSize);
      xPosition = overlay.x - textWidth / 2;
    } else if (overlay.alignment === 'right') {
      const textWidth = font.widthOfTextAtSize(overlay.text, overlay.fontSize);
      xPosition = overlay.x - textWidth;
    }
    
    page.drawText(overlay.text, {
      x: xPosition,
      y: height - overlay.y,
      size: overlay.fontSize,
      font: font,
      color: rgb(color.r, color.g, color.b),
    });
  }
  
  return await pdfDoc.save();
}

export function downloadPDF(pdfBytes: Uint8Array, filename: string = 'edited.pdf'): void {
  const blob = new Blob([pdfBytes], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
