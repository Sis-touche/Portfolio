import ToolsSection from '../sections/ToolsSection';
import type { Tool } from '../sections/ToolsSection';

import higgsfield from '../../assets/uiux/higgsfield.png';
import capcut from '../../assets/uiux/capcut.png';

// Liste statique définie hors du composant : créée une seule fois,
// ce qui permet à memo(ToolsSection) d'éviter les rendus inutiles.
const tools: Tool[] = [
  { name: 'CapCut', logo: capcut },
  { name: 'Higgsfield', logo: higgsfield },
];

function MyToolsVideo() {
  return <ToolsSection tools={tools} />;
}

export default MyToolsVideo;