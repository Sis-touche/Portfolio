import React from 'react'
import { useTranslation } from '../../i18n'
import boite from "../../assets/boite.png"
import BoutonViewAll from '../ui/BoutonViewAll';
function GraphicProject() {
    const {t} = useTranslation();
  return (
    <div className='flex flex-col items-start p-4'>
        <div className='flex flex-col items-start '>
            <h2 className="font-['Ancizar_Serif_Variable'] text-4xl sm:text-5xl lg:text-[34px] font-bold text-[#2E2833] ">
                {t('graphic_title')}{' '}
                <br />
                <span className="bg-gradient-to-r from-[#8E30D6] to-[#0A358C] bg-clip-text text-transparent">
                {t('graphic_title_hightlight')}
                </span>
            </h2>
            <img src={boite} alt="" className='aspect-[10/10] '/>
            <p className="max-w-[520px] ">{t('project_description')}</p>
        </div>
        <div className=' flex flex-col gap-3'>
            <BoutonViewAll view_all={t('view_all')} showreel={t('whatch')} />
            <div>

            </div>
        </div>

    </div>
  )
}

export default GraphicProject;