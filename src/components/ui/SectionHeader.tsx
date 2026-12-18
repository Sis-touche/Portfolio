const SectionHeader = ({ title, subtitle }: { title: string; subtitle?: string }) => {
  return (
    <div className='text-center mb-12'>
      <h2 className='text-3xl font-bold text-[#0f172a] mb-3'>{title}</h2>
      {subtitle && <p className='text-[#64748b] text-sm'>{subtitle}</p>}
    </div>
  );
};

export default SectionHeader;
