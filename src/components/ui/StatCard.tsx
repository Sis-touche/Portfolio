const StatCard = ({ num, label }: { num: string; label: string }) => {
  return (
    <div className='bg-white rounded-xl border border-[#e2e8f0] p-5 text-center shadow-sm'>
      <div className='text-2xl font-bold text-[#0f172a] mb-1'>{num}</div>
      <div className='text-xs text-[#64748b] font-medium uppercase tracking-wide'>{label}</div>
    </div>
  );
};

export default StatCard;
