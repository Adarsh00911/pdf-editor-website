import TextEditor from '../TextEditor';
import { useState } from 'react';

export default function TextEditorExample() {
  const [replacementText, setReplacementText] = useState('');
  const [recentEdits, setRecentEdits] = useState([
    { id: '1', text: 'John Doe', page: 1 },
    { id: '2', text: 'Updated Address', page: 2 },
  ]);

  return (
    <TextEditor
      replacementText={replacementText}
      onReplacementTextChange={setReplacementText}
      onApplyText={() => console.log('Apply text')}
      onClearAll={() => setRecentEdits([])}
      onGeneratePDF={() => console.log('Generate PDF')}
      recentEdits={recentEdits}
      isGenerating={false}
    />
  );
}
