export const STORAGE_KEY = 'restaurant-onboarding-demo-v1';

export function slugify(name) {
  return name.trim().toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50).replace(/-$/, '');
}

export function createOnboarding(name, tableCount, profile = {}) {
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const slug = slugify(cleanName);
  const count = Number(tableCount);
  const address = typeof profile.address === 'string' ? profile.address.trim() : '';
  const openingHours = typeof profile.openingHours === 'string' ? profile.openingHours.trim() : '';
  const currency = typeof profile.currency === 'string' ? profile.currency.trim().toUpperCase() : 'INR';
  const timeZone = typeof profile.timeZone === 'string' ? profile.timeZone.trim() : 'Asia/Kolkata';
  if (!cleanName || cleanName.length > 80 || !slug || !Number.isInteger(count) || count < 1 || count > 100 || address.length > 200 || openingHours.length > 160 || !/^[A-Z]{3}$/.test(currency) || !timeZone) return null;
  try { new Intl.DateTimeFormat('en', { timeZone }); } catch { return null; }
  const tableLabels = Array.from({ length: count }, (_, index) => {
    const label = profile.tableLabels?.[index];
    return typeof label === 'string' && label.trim() ? label.trim() : String(index + 1);
  });
  if (tableLabels.some((label) => label.length > 40) || new Set(tableLabels.map((label) => label.toLocaleLowerCase())).size !== count) return null;
  return { name: cleanName, slug, tableCount: count, address, openingHours, currency, timeZone, tableLabels };
}

export function tableUrl(base, setup, table) {
  const url = new URL(base);
  url.search = '';
  url.hash = '';
  url.searchParams.set('restaurant', setup.slug);
  url.searchParams.set('table', String(table));
  return url.toString();
}

export function resolveTable(search, setup) {
  const params = new URLSearchParams(search);
  if (!params.has('restaurant') && !params.has('table')) return { kind: 'none' };
  const table = params.get('table');
  if (!setup || params.get('restaurant') !== setup.slug || !/^[1-9]\d*$/.test(table || '') || Number(table) > setup.tableCount) return { kind: 'invalid' };
  return { kind: 'table', table };
}

export function readSetup() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    const setup = createOnboarding(saved?.name, saved?.tableCount, saved || {});
    return setup && setup.slug === saved.slug ? setup : null;
  } catch {
    return null;
  }
}
