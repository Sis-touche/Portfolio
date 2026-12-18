
import ToolsSection from '../sections/ToolsSection';
import type { Tool } from '../sections/ToolsSection';
import higgsfield from '../../assets/uiux/higgsfield.png'
import capcut from '../../assets/uiux/capcut.png'

function MyToolsVideo() {

  const tools: Tool[] = [
    {
      name: 'PhotoShop',
      logo: capcut
    },
    {
        name: 'Illustrator',
        logo: higgsfield
    }
  ]

  return (
    <ToolsSection
      tools={tools}
    />
  )
}

export default MyToolsVideo;
