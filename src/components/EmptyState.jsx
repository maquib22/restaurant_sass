import Icon from './Icon.jsx';

export default function EmptyState({ title, text }) {
  return (
    <div className="rounded-[9px] border border-dashed border-[#deddd6] px-5 py-[50px] text-center text-[#77786f]">
      <span className="mx-auto mb-3 grid h-[45px] w-[45px] place-items-center rounded-full bg-[#e9eee5] text-[#49664e]"><Icon name="chef" size={24}/></span>
      <h2 className="m-0 mb-[5px] font-display text-[21px] font-normal text-[#41433d]">{title}</h2>
      <p className="m-0 text-[11px] text-[#909189]">{text}</p>
    </div>
  );
}
