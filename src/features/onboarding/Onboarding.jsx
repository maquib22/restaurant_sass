import { useEffect } from 'react';
import { useReduxState } from '../../store/useReduxState.js';
import QRCode from 'qrcode';
import { createOnboarding, tableUrl } from './onboarding.js';

const field = 'mt-2 block w-full rounded-md border border-[#d9ddd5] bg-white px-3 py-2 text-sm text-ink';
const button = 'rounded-md border-0 bg-brand px-4 py-3 text-sm font-semibold text-white hover:bg-brand-dark';

function TableQr({ setup, number, onReady }) {
  const link = tableUrl(window.location.href, setup, number);
  const [image, setImage] = useReduxState(`qr.${number}.image`, '');
  const [error, setError] = useReduxState(`qr.${number}.error`, false);
  useEffect(() => {
    let active = true;
    setImage('');
    setError(false);
    QRCode.toDataURL(link, { width: 256, margin: 2, errorCorrectionLevel: 'M' }).then((result) => {
      if (active) { setImage(result); onReady(link); }
    }).catch(() => { if (active) setError(true); });
    return () => { active = false; };
  }, [link]);
  return <article className="rounded-xl border border-border bg-white p-4 text-center print:break-inside-avoid">
    <h3 className="m-0 text-base font-semibold">Table {setup.tableLabels[number - 1]}</h3>
    {image ? <img className="mx-auto my-3 h-40 w-40 max-w-full" src={image} alt={`QR code for table ${setup.tableLabels[number - 1]}`} /> : <p className="my-8 text-sm">{error ? 'Could not create QR code.' : 'Creating QR code…'}</p>}
    <a className="block break-all text-xs text-brand print:hidden" href={link}>{link}</a>
    {image && <a className="mt-3 inline-block text-sm font-semibold text-brand print:hidden" href={image} download={`${setup.slug}-table-${number}.png`}>Download QR</a>}
  </article>;
}

export default function Onboarding({ initialSetup, onSave, onClose, storageError }) {
  const [name, setName] = useReduxState('onboarding.name', initialSetup?.name || '');
  const [count, setCount] = useReduxState('onboarding.count', String(initialSetup?.tableCount || ''));
  const [address, setAddress] = useReduxState('onboarding.address', initialSetup?.address || '');
  const [currency, setCurrency] = useReduxState('onboarding.currency', initialSetup?.currency || 'INR');
  const [timeZone, setTimeZone] = useReduxState('onboarding.timeZone', initialSetup?.timeZone || 'Asia/Kolkata');
  const [openingHours, setOpeningHours] = useReduxState('onboarding.openingHours', initialSetup?.openingHours || '');
  const [tableLabels, setTableLabels] = useReduxState('onboarding.tableLabels', initialSetup?.tableLabels || []);
  const [readyLinks, setReadyLinks] = useReduxState('onboarding.readyLinks', {});
  const [error, setError] = useReduxState('onboarding.error', '');
  const submit = (event) => {
    event.preventDefault();
    const setup = createOnboarding(name, count, { address, currency, timeZone, openingHours, tableLabels });
    if (!setup) { setError('Check the restaurant details, table count, time zone, and ensure table labels are unique.'); return; }
    setError('');
    onSave(setup);
  };
  return <section className="mx-auto max-w-6xl px-5 py-10 pb-28">
    <div className="flex flex-wrap items-start justify-between gap-4 print:hidden">
      <div><p className="m-0 text-xs font-bold uppercase tracking-widest text-muted">Restaurant setup · local demo</p><h1 className="my-3 font-display text-5xl font-normal">Set up your restaurant</h1><p className="max-w-2xl text-sm leading-relaxed text-muted">Add your restaurant and create a unique QR link for each table.</p></div>
      <button className="rounded-md border border-border bg-white px-4 py-2 text-sm" onClick={onClose}>Back to menu setup</button>
    </div>
    <p className="rounded-md bg-[#f0eee6] p-4 text-sm leading-relaxed text-[#686a63]">Demo only: setup is stored in this browser. QR links need this setup in the browser that opens them and are not secure or ready for restaurant use.</p>
    <form className="mt-6 grid gap-4 rounded-xl border border-border bg-white p-5 sm:grid-cols-2 print:hidden" onSubmit={submit}>
      <label className="text-sm font-semibold">Restaurant name<input className={field} value={name} onChange={(event) => setName(event.target.value)} required maxLength={80} /></label>
      <label className="text-sm font-semibold">Number of tables<input className={field} type="number" min="1" max="100" step="1" value={count} onChange={(event) => setCount(event.target.value)} required /></label>
      <label className="text-sm font-semibold sm:col-span-2">Address (optional)<input className={field} value={address} onChange={(event) => setAddress(event.target.value)} maxLength={200} /></label>
      <label className="text-sm font-semibold">Currency code<input className={field} value={currency} onChange={(event) => setCurrency(event.target.value)} minLength={3} maxLength={3} required aria-describedby="currency-help"/><span id="currency-help" className="mt-1 block text-xs font-normal text-muted">Three-letter code, such as INR or USD.</span></label>
      <label className="text-sm font-semibold">Time zone<input className={field} value={timeZone} onChange={(event) => setTimeZone(event.target.value)} required aria-describedby="timezone-help"/><span id="timezone-help" className="mt-1 block text-xs font-normal text-muted">Use a time zone such as Asia/Kolkata.</span></label>
      <label className="text-sm font-semibold sm:col-span-2">Opening hours (optional)<input className={field} value={openingHours} onChange={(event) => setOpeningHours(event.target.value)} maxLength={160} placeholder="e.g. Mon–Sat, 11:00–22:00"/><span className="mt-1 block text-xs font-normal text-muted">For display only; orders are not restricted by these hours.</span></label>
      {Number.isInteger(Number(count)) && Number(count) >= 1 && Number(count) <= 100 && <fieldset className="rounded-md border border-border p-4 sm:col-span-2"><legend className="px-1 text-sm font-semibold">Table labels</legend><p className="mt-0 text-xs text-muted">Optional; leave blank to use the table number. Labels must be unique. Changing a label does not change its QR link.</p><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: Number(count) }, (_, index) => <label className="text-xs font-semibold" key={index}>Table {index + 1}<input className={field} maxLength={40} placeholder={String(index + 1)} value={tableLabels[index] || ''} onChange={(event) => setTableLabels((current) => { const next = [...current]; next[index] = event.target.value; return next; })}/></label>)}</div></fieldset>}
      {(error || storageError) && <p role="alert" className="m-0 text-sm text-red-700 sm:col-span-2">{error || storageError}</p>}
      <div className="sm:col-span-2"><button className={button} type="submit">Save and generate table QR codes</button></div>
    </form>
    {initialSetup && <section className="mt-8 print:mt-0"><h2 className="font-display text-3xl font-normal">Your table codes</h2><p className="text-sm text-muted">{initialSetup.name} · {initialSetup.tableCount} {initialSetup.tableCount === 1 ? 'table' : 'tables'}</p><button className={`${button} mb-5 print:hidden disabled:cursor-not-allowed disabled:opacity-50`} type="button" disabled={!Array.from({ length: initialSetup.tableCount }, (_, i) => tableUrl(window.location.href, initialSetup, i + 1)).every((link) => readyLinks[link])} onClick={() => window.print()}>Print all QR codes</button><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 print:grid-cols-3">{Array.from({ length: initialSetup.tableCount }, (_, i) => <TableQr key={`${initialSetup.slug}-${i + 1}`} setup={initialSetup} number={i + 1} onReady={(link) => setReadyLinks((current) => current[link] ? current : { ...current, [link]: true })} />)}</div></section>}
  </section>;
}
