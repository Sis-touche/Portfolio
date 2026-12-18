const ProcessStep = ({ num, title, desc }: { num: string; title: string; desc: string }) => {
  return (
    <div className='text-center'>
      <div className='w-12 h-12 rounded-full bg-indigo-100 flex items-center justify-center mx-auto mb-4 text-indigo-600 font-bold text-sm border border-indigo-200'>
        {num}
      </div>
      <h3 className='text-sm font-bold text-[#0f172a] mb-2'>{title}</h3>
      <p className='text-xs text-[#64748b] leading-relaxed'>{desc}</p>
    </div>
  );
};

export default ProcessStep;
