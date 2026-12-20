import ToolsSection from '../sections/ToolsSection';
import type { Tool } from '../sections/ToolsSection';

import figma from '../../assets/uiux/figma.png';
import canva from '../../assets/uiux/canva.png';
import stitch from '../../assets/uiux/stitch.png';
import illustrator from '../../assets/uiux/illustrator.png';

// Liste statique définie hors du composant : créée une seule fois,
// et la référence reste identique entre les rendus.
const tools: Tool[] = [
  { name: 'Figma', logo: figma },
  { name: 'Canva', logo: canva },
  { name: 'Google Stitch', logo: stitch },
  { name: 'Illustrator', logo: illustrator },
];

function MyTools() {
  return <ToolsSection tools={tools} />;
}

export default MyTools;