export default function QueueStat({ count, children }) {
  return (
    <div className="flex h-[62px] min-w-[92px] items-center justify-center gap-[7px] rounded-lg border border-[#dfe6db] bg-[#e9eee5] min-[761px]:h-[76px] min-[761px]:min-w-[130px] min-[761px]:gap-3">
      <strong className="font-display text-[27px] font-normal text-[#355a42] min-[761px]:text-[36px]">{count.toString().padStart(2, '0')}</strong>
      <span className="text-[7px] leading-[1.5] tracking-[1px] text-[#788073] min-[761px]:text-[9px]">{children}</span>
    </div>
  );
}
