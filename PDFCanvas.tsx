import PDFCanvas from '../PDFCanvas';
import { useState } from 'react';

export default function PDFCanvasExample() {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoom, setZoom] = useState(1);
  
  const mockFile = new File([''], 'sample.pdf', { type: 'application/pdf' });

  return (
    <div className="h-screen">
      <PDFCanvas
        file={mockFile}
        currentPage={currentPage}
        totalPages={5}
        zoom={zoom}
        onPageChange={setCurrentPage}
        onZoomChange={setZoom}
        onCanvasClick={(x, y) => console.log('Canvas clicked at:', x, y)}
        pdfDocument={null}
        textOverlays={[]}
      />
    </div>
  );
}
