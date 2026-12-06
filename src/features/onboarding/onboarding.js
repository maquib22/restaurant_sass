export const STORAGE_KEY = 'restaurant-onboarding-demo-v1';

export function slugify(name) {
  return name.trim().toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 50).replace(/-$/, '');
}

export function createOnboarding(name, tableCount) {
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const slug = slugify(cleanName);
  const count = Number(tableCount);
  if (!cleanName || cleanName.length > 80 || !slug || !Number.isInteger(count) || count < 1 || count > 100) return null;
  return { name: cleanName, slug, tableCount: count };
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
    const setup = createOnboarding(saved?.name, saved?.tableCount);
    return setup && setup.slug === saved.slug ? setup : null;
  } catch {
    return null;
  }
}
