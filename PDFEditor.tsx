import { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import UploadZone from '@/components/UploadZone';
import FontControls from '@/components/FontControls';
import TextEditor from '@/components/TextEditor';
import PDFCanvas from '@/components/PDFCanvas';
import ProgressLoader from '@/components/ProgressLoader';
import AdPlaceholder from '@/components/AdPlaceholder';
import { useToast } from '@/hooks/use-toast';
import { loadPDF, generateModifiedPDF, downloadPDF, type TextOverlay } from '@/lib/pdfUtils';
import type { PDFDocumentProxy } from 'pdfjs-dist/types/src/display/api';

interface TextEdit {
  id: string;
  text: string;
  page: number;
}

export default function PDFEditor() {
  const [file, setFile] = useState<File | null>(null);
  const [pdfDocument, setPdfDocument] = useState<PDFDocumentProxy | null>(null);
  const [selectedFont, setSelectedFont] = useState('Helvetica');
  const [fontSize, setFontSize] = useState(16);
  const [textColor, setTextColor] = useState('#000000');
  const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>('left');
  const [replacementText, setReplacementText] = useState('');
  const [recentEdits, setRecentEdits] = useState<TextEdit[]>([]);
  const [textOverlays, setTextOverlays] = useState<TextOverlay[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [isGenerating, setIsGenerating] = useState(false);
  const [clickPosition, setClickPosition] = useState<{ x: number; y: number } | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (file) {
      loadPDF(file)
        .then(pdf => {
          setPdfDocument(pdf);
          setTotalPages(pdf.numPages);
          setCurrentPage(1);
        })
        .catch(error => {
          console.error('Error loading PDF:', error);
          toast({
            title: "Error loading PDF",
            description: "Failed to load the PDF file. Please try again.",
            variant: "destructive",
            duration: 3000,
          });
        });
    }
  }, [file, toast]);

  const handleFileSelect = (selectedFile: File) => {
    setFile(selectedFile);
    setTextOverlays([]);
    setRecentEdits([]);
    setClickPosition(null);
    
    toast({
      title: "✓ PDF loaded successfully",
      description: `${selectedFile.name} is ready to edit.`,
      className: "bg-success text-success-foreground",
      duration: 2000,
    });
  };

  const handleCanvasClick = (x: number, y: number) => {
    setClickPosition({ x, y });
    console.log('Canvas clicked at:', x, y);
  };

  const handleApplyText = () => {
    if (replacementText.trim() && clickPosition) {
      const newOverlay: TextOverlay = {
        id: Date.now().toString(),
        text: replacementText,
        x: clickPosition.x,
        y: clickPosition.y,
        page: currentPage,
        fontSize: fontSize,
        fontFamily: selectedFont,
        color: textColor,
        alignment: alignment,
      };
      
      setTextOverlays([...textOverlays, newOverlay]);
      
      const newEdit: TextEdit = {
        id: newOverlay.id,
        text: replacementText,
        page: currentPage,
      };
      setRecentEdits([newEdit, ...recentEdits]);
      
      setReplacementText('');
      setClickPosition(null);
      
      toast({
        title: "✓ Text applied",
        description: "Your text has been added to the PDF.",
        className: "bg-success text-success-foreground",
        duration: 2000,
      });
    } else if (!clickPosition) {
      toast({
        title: "Click on the PDF first",
        description: "Please click where you want to add text on the PDF canvas.",
        duration: 2000,
      });
    }
  };

  const handleClearAll = () => {
    setRecentEdits([]);
    setTextOverlays([]);
    setClickPosition(null);
    toast({
      title: "Edits cleared",
      description: "All text edits have been removed.",
      duration: 2000,
    });
  };

  const handleGeneratePDF = async () => {
    if (!file || textOverlays.length === 0) return;
    
    setIsGenerating(true);
    
    try {
      const pdfBytes = await generateModifiedPDF(file, textOverlays);
      const originalName = file.name.replace('.pdf', '');
      downloadPDF(pdfBytes, `${originalName}_edited.pdf`);
      
      toast({
        title: "✅ PDF updated successfully",
        description: "Your edited PDF has been downloaded.",
        className: "bg-success text-success-foreground animate-bounce",
        duration: 3000,
      });
    } catch (error) {
      console.error('Error generating PDF:', error);
      toast({
        title: "Error generating PDF",
        description: "Failed to generate the edited PDF. Please try again.",
        variant: "destructive",
        duration: 3000,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <div className="flex justify-center p-4 sm:p-6 bg-background">
        <AdPlaceholder size="banner" />
      </div>
      
      {!file ? (
        <main className="flex-1">
          <UploadZone onFileSelect={handleFileSelect} />
        </main>
      ) : (
        <main className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          <div className="hidden lg:block">
            <FontControls
              selectedFont={selectedFont}
              fontSize={fontSize}
              textColor={textColor}
              alignment={alignment}
              onFontChange={setSelectedFont}
              onSizeChange={setFontSize}
              onColorChange={setTextColor}
              onAlignmentChange={setAlignment}
            />
          </div>
          
          <div className="lg:hidden p-4 glass border-b">
            <details className="cursor-pointer">
              <summary className="font-semibold text-sm">Font Controls (Tap to expand)</summary>
              <div className="mt-4">
                <FontControls
                  selectedFont={selectedFont}
                  fontSize={fontSize}
                  textColor={textColor}
                  alignment={alignment}
                  onFontChange={setSelectedFont}
                  onSizeChange={setFontSize}
                  onColorChange={setTextColor}
                  onAlignmentChange={setAlignment}
                />
              </div>
            </details>
          </div>
          
          <PDFCanvas
            file={file}
            currentPage={currentPage}
            totalPages={totalPages}
            zoom={zoom}
            onPageChange={setCurrentPage}
            onZoomChange={setZoom}
            onCanvasClick={handleCanvasClick}
            pdfDocument={pdfDocument}
            textOverlays={textOverlays}
          />
          
          <div className="lg:hidden">
            <TextEditor
              replacementText={replacementText}
              onReplacementTextChange={setReplacementText}
              onApplyText={handleApplyText}
              onClearAll={handleClearAll}
              onGeneratePDF={handleGeneratePDF}
              recentEdits={recentEdits}
              isGenerating={isGenerating}
            />
          </div>
          
          <div className="hidden lg:block">
            <div className="flex flex-col h-full">
              <TextEditor
                replacementText={replacementText}
                onReplacementTextChange={setReplacementText}
                onApplyText={handleApplyText}
                onClearAll={handleClearAll}
                onGeneratePDF={handleGeneratePDF}
                recentEdits={recentEdits}
                isGenerating={isGenerating}
              />
              <div className="p-4 border-t">
                <AdPlaceholder size="sidebar" />
              </div>
            </div>
          </div>
        </main>
      )}
      
      <div className="flex justify-center p-4 sm:p-6 bg-background border-t">
        <AdPlaceholder size="footer" />
      </div>
      
      <Footer />
      
      {isGenerating && <ProgressLoader />}
    </div>
  );
}
