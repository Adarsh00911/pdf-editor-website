import FontControls from '../FontControls';
import { useState } from 'react';

export default function FontControlsExample() {
  const [selectedFont, setSelectedFont] = useState('Inter');
  const [fontSize, setFontSize] = useState(16);
  const [textColor, setTextColor] = useState('#000000');
  const [alignment, setAlignment] = useState<'left' | 'center' | 'right'>('left');

  return (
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
  );
}
