import ToolsSection from '../sections/ToolsSection';
import type { Tool } from '../sections/ToolsSection';

import ps from '../../assets/uiux/ps.png';
import canva from '../../assets/uiux/canva.png';
import indesign from '../../assets/uiux/id.png';
import illustrator from '../../assets/uiux/illustrator.png';

// Liste statique définie hors du composant : créée une seule fois,
// ce qui permet à memo(ToolsSection) d'éviter les rendus inutiles.
const tools: Tool[] = [
  { name: 'PhotoShop', logo: ps },
  { name: 'InDesign', logo: indesign },
  { name: 'Illustrator', logo: illustrator },
  { name: 'Canva', logo: canva },
];

function MyToolsGraphic() {
  return <ToolsSection tools={tools} />;
}

export default MyToolsGraphic;