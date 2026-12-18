import React from 'react'
import { useTranslation } from '../../i18n'
import boite from "../../assets/boite.png"
import BoutonViewAll from '../ui/BoutonViewAll';
function UIUX_projects() {
    const {t} = useTranslation();
  return (
    <div className='flex items-center justify-between p-4'>
        <div className='flex flex-col items-start relative'>
            <h2 className="font-['Ancizar_Serif_Variable'] text-4xl sm:text-5xl lg:text-[34px] font-bold text-[#2E2833] absolute">
                {t('uiux')}{' '}
                <span className="bg-gradient-to-r from-[#8E30D6] to-[#0A358C] bg-clip-text text-transparent">
                {t('project_hightlight')}
                </span>
            </h2>
            <img src={boite} alt="" className='aspect-[25/25] inset-0'/>
            <p className="max-w-[520px] ">{t('project_description')}</p>
        </div>
        <div className=' flex flex-col gap-3'>
        {/* bouton droite */}
            <BoutonViewAll view_all={t('view_all')} showreel={t('whatch')} />
            <div>

            </div>
        </div>

    </div>
  )
}

export default UIUX_projects