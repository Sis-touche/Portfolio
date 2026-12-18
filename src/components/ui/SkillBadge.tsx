const SkillBadge = ({ name, color }: { name: string; color: string }) => {
  return (
    <div className={`${color} px-4 py-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 whitespace-nowrap shadow-sm`}>
      {name}
    </div>
  );
};

export default SkillBadge;
