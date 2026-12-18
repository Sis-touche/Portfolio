
import ToolsSection from '../sections/ToolsSection';
import type { Tool } from '../sections/ToolsSection';
import ps from '../../assets/uiux/ps.png'
import canva from '../../assets/uiux/canva.png'
import id from '../../assets/uiux/id.png'
import illustrator from '../../assets/uiux/illustrator.png'

function MyToolsGraphic() {

  const tools: Tool[] = [
    {
      name: 'PhotoShop',
      logo: ps
    },
    {
      name: 'InDesign',
      logo: id
    },
    {
        name: 'Illustrator',
        logo: illustrator
    },
    {
      name: 'Canva',
      logo: canva
    },
  ]

  return (
    <ToolsSection
      tools={tools}
    />
  )
}

export default MyToolsGraphic;
