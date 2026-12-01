import Papa from 'papaparse';

export type DataRow = Record<string, unknown> & { id: string; slug: string; name: string };
export type EntityKind = 'shops' | 'brands';
export const SHOP_COLUMNS = ['id','slug','name','brand_name','address','city','country','latitude','longitude','category','official_site','instagram_url','phone','email','logo_url','image_url','is_unique_shop','is_active'];
export const BRAND_COLUMNS = ['id','slug','name','country','category','brand_tier','official_website','instagram_url','tiktok_url','logo_url','is_active'];
export const CATEGORIES = ['streetwear','sneakers','accessories','luxury','vintage','sportswear','contemporary','techwear','outdoor','heritage','designer','skate','underground','gothic','records'];
export const columnsFor = (kind: EntityKind) => kind === 'shops' ? SHOP_COLUMNS : BRAND_COLUMNS;
export const empty = (value: unknown) => value == null || String(value).trim() === '';
export type Filters = { city: string; country: string; category: string; active: string; noLogo: boolean; noWebsite: boolean; noInstagram: boolean; noCategory: boolean; lowPrecision: boolean; duplicateAddress: boolean };
export const DEFAULT_FILTERS: Filters = { city: 'all', country: 'all', category: 'all', active: 'all', noLogo: false, noWebsite: false, noInstagram: false, noCategory: false, lowPrecision: false, duplicateAddress: false };
// public.shops coordinates are numeric(...,8); JSON numbers omit trailing zeroes.
export function lowPrecision(row: Record<string, unknown>) {
  return ['latitude','longitude'].some(key => {
    const value = row[key];
    if (empty(value)) return true;
    if (typeof value === 'number') return !Number.isFinite(value); // stored scale is 8, not JS display length
    return !/^-?\d+\.\d{8,}$/.test(String(value));
  });
}
export function duplicateAddressIds(rows: DataRow[]) {
  const groups = new Map<string, string[]>();
  for (const row of rows) {
    if (empty(row.address)) continue;
    const key = [row.country, row.city, row.address].map(v => String(v ?? '').trim().toLowerCase().replace(/\s+/g, ' ')).join('|');
    groups.set(key, [...(groups.get(key) ?? []), row.id]);
  }
  return new Set([...groups.values()].filter(ids => ids.length > 1).flat());
}
export function matchesFilters(row: DataRow, kind: EntityKind, filters: Filters, duplicates: Set<string>, brandCities: Map<string, Set<string>> = new Map()) {
  return (filters.city === 'all' || (kind === 'shops' ? row.city === filters.city : brandCities.get(row.id)?.has(filters.city))) &&
    (filters.country === 'all' || row.country === filters.country) &&
    (filters.category === 'all' || row.category === filters.category) &&
    (filters.active === 'all' || (filters.active === 'true' ? row.is_active === true : row.is_active !== true)) &&
    (!filters.noLogo || empty(row.logo_url)) &&
    (!filters.noWebsite || empty(row[kind === 'shops' ? 'official_site' : 'official_website'])) &&
    (!filters.noInstagram || empty(row.instagram_url)) &&
    (!filters.noCategory || empty(row.category)) &&
    (!filters.lowPrecision || lowPrecision(row)) &&
    (!filters.duplicateAddress || duplicates.has(row.id));
}
export function exportRows(filtered: DataRow[], selected: Set<string>) {
  return selected.size ? filtered.filter(row => selected.has(row.id)) : filtered;
}
export function makeCSV(kind: EntityKind, rows: Record<string, unknown>[]) {
  const columns = columnsFor(kind);
  const values = rows.map(row => columns.map(column => {
    const value = row[column];
    if (value == null) return '';
    if (kind === 'shops' && ['latitude','longitude'].includes(column) && typeof value === 'number') return value.toFixed(8);
    return String(value);
  }));
  return '\uFEFF' + Papa.unparse({ fields: columns, data: values }, { escapeFormulae: true, newline: '\r\n' });
}
export function downloadCSV(kind: EntityKind, rows: Record<string, unknown>[], template = false) {
  const url = URL.createObjectURL(new Blob([makeCSV(kind, rows)], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `${kind}_${template ? 'template' : 'export'}_${new Date().toISOString().slice(0,10)}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}
export type ImportRow = { rowNumber: number; action: 'new' | 'updated'; targetId?: string; name: string; changes: Record<string, unknown>; errors: string[] };
export function planImport(kind: EntityKind, text: string, existing: DataRow[], brands: DataRow[] = []): ImportRow[] {
  const csv = Papa.parse<string[]>(text.replace(/^\uFEFF/, ''), { skipEmptyLines: 'greedy' });
  const headers = (csv.data[0] ?? []).map(h => h.trim().toLowerCase());
  if (csv.data.length < 2) throw new Error('CSV needs a header and at least one data row.');
  if (new Set(headers).size !== headers.length) throw new Error('Duplicate column headers.');
  const allowed = new Set([...columnsFor(kind), 'description', ...(kind === 'brands' ? ['history','banner_url','affiliate_url'] : [])]);
  const unknown = headers.filter(h => !allowed.has(h));
  if (unknown.length) throw new Error(`Unknown columns: ${unknown.join(', ')}`);
  const ids = new Map(existing.map(row => [row.id, row]));
  const slugs = new Map(existing.map(row => [row.slug, row]));
  const seen = new Set<string>();
  return csv.data.slice(1).map((cells, index) => {
    const rowNumber = index + 2;
    const errors = csv.errors.filter(e => e.row === index + 1).map(e => e.message);
    if (cells.length !== headers.length) errors.push('Column count does not match the header.');
    const raw: Record<string, string> = {};
    headers.forEach((h,i) => { const value = (cells[i] ?? '').trim().replace(/^'(?=[=+\-@\t\r])/, ''); if (value) raw[h] = value; });
    const byId = raw.id ? ids.get(raw.id) : undefined;
    const bySlug = raw.slug ? slugs.get(raw.slug) : undefined;
    if (byId && bySlug && byId.id !== bySlug.id) errors.push('ID and slug identify different records.');
    const target = byId ?? bySlug;
    const changes: Record<string, unknown> = { ...raw };
    delete changes.id;
    if (raw.id && !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(raw.id)) errors.push('Invalid UUID in id.');
    if (!target) {
      if (raw.id) changes.id = raw.id;
      if (!raw.slug && raw.name) changes.slug = raw.name.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
      for (const key of kind === 'shops' ? ['name','address','city','country','latitude','longitude','slug'] : ['name','slug']) {
        if (empty(changes[key])) errors.push(`Missing ${key} for new ${kind === 'shops' ? 'shop' : 'brand'}.`);
      }
    }
    for (const key of ['is_active','is_unique_shop']) {
      if (!raw[key]) continue;
      if (!['true','false'].includes(raw[key].toLowerCase())) errors.push(`${key} must be true or false.`);
      else changes[key] = raw[key].toLowerCase() === 'true';
    }
    if (raw.category && !CATEGORIES.includes(raw.category)) errors.push('Invalid category.');
    if (raw.brand_tier && !['established','emerging'].includes(raw.brand_tier)) errors.push('brand_tier must be established or emerging.');
    for (const key of ['official_site','official_website','instagram_url','tiktok_url','logo_url','image_url','banner_url','affiliate_url']) {
      if (!raw[key]) continue;
      try { if (!['https:','http:'].includes(new URL(raw[key]).protocol)) throw new Error(); }
      catch { errors.push(`${key} must be a valid http(s) URL.`); }
    }
    for (const key of ['latitude','longitude']) {
      if (!raw[key]) continue;
      const number = Number(raw[key]);
      const max = key === 'latitude' ? 90 : 180;
      if (!Number.isFinite(number) || Math.abs(number) > max || !/^-?\d+(\.\d+)?$/.test(raw[key])) errors.push(`${key} is outside its valid range.`);
      else if (!/^-?\d+\.\d{8,}$/.test(raw[key])) errors.push(`${key} needs at least 8 decimal places.`);
      // Keep supplied decimal text; Postgres numeric stores it without browser rounding.
    }
    if (kind === 'shops') {
      delete changes.brand_name;
      if (raw.brand_name && raw.brand_name !== '-') {
        const matches = brands.filter(b => b.name.toLowerCase() === raw.brand_name.toLowerCase());
        if (matches.length !== 1) errors.push(`brand_name must match one existing brand: ${raw.brand_name}.`);
        else changes.brand_id = matches[0].id;
      }
    }
    const key = target ? `id:${target.id}` : `slug:${changes.slug}`;
    if (seen.has(key)) errors.push('Duplicate target within this file.');
    seen.add(key);
    if (!target && changes.slug && slugs.has(String(changes.slug))) errors.push('Slug already exists.');
    const merged = { ...target, ...changes };
    if (kind === 'brands' && merged.is_active !== false && !['official_website','instagram_url','tiktok_url','affiliate_url'].some(k => !empty(merged[k]))) errors.push('An active brand needs at least one external link.');
    if (target && !Object.keys(changes).length) errors.push('No non-empty fields to update.');
    return { rowNumber, action: target ? 'updated' : 'new', targetId: target?.id, name: String(changes.name ?? target?.name ?? changes.slug ?? 'Unnamed'), changes, errors };
  });
}
