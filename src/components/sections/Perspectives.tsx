import { useTranslation } from '../../i18n'

function Perspectives() {
    const {t} = useTranslation();
  return (
    <div id='services' className='flex items-center justify-between p-4 scroll-mt-20'>
        <h2 className="font-['Ancizar_Serif_Variable'] text-4xl sm:text-5xl lg:text-[34px] font-bold text-[#2E2833] leading-none">
            {t('my_perspective')}{' '}
            <br />
            <span className="bg-gradient-to-r from-[#8E30D6] to-[#0A358C] italic bg-clip-text text-transparent">
            {t('my_perspecive_hightlight')}
            </span>
          </h2>
          <p className="max-w-[520px]">{t('perspective_description')}</p>

    </div>
  )
}

export default Perspectives