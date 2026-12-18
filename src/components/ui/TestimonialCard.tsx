const TestimonialCard = ({ name, role, text }: { name: string; role: string; text: string }) => {
  return (
    <div className='bg-white rounded-2xl border border-[#e2e8f0] p-8 shadow-sm'>
      <p className='text-[#64748b] text-sm leading-relaxed mb-6 italic'>"{text}"</p>
      <div className='flex items-center gap-3'>
        <div className='w-10 h-10 rounded-full bg-indigo-200 flex items-center justify-center text-indigo-600 font-bold text-xs'>
          {name.charAt(0)}
        </div>
        <div>
          <div className='text-sm font-bold text-[#0f172a]'>{name}</div>
          <div className='text-xs text-[#64748b]'>{role}</div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;
