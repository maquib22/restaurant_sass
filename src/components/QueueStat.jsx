export default function QueueStat({ count, children }) {
  return (
    <div className="flex h-15.5 min-w-23 items-center justify-center gap-1.75 rounded-lg border border-[#dfe6db] bg-[#e9eee5] min-[761px]:h-19 min-[761px]:min-w-32.5 min-[761px]:gap-3">
      <strong className="font-display text-[27px] font-normal text-[#355a42] min-[761px]:text-[36px]">{count.toString().padStart(2, '0')}</strong>
      <span className="text-[7px] leading-normal tracking-[1px] text-[#788073] min-[761px]:text-[9px]">{children}</span>
    </div>
  );
}
