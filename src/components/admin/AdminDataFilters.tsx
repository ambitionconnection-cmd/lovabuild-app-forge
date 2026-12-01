import { useEffect, useState } from 'react';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { DEFAULT_FILTERS, type Filters, type DataRow, type EntityKind } from '@/lib/adminDataTools';

export function useAdminDataFilters(kind: EntityKind) {
  const key = `flyaf_admin_${kind}_filters`;
  const [filters, setFilters] = useState<Filters>(() => {
    try { return { ...DEFAULT_FILTERS, ...JSON.parse(localStorage.getItem(key) ?? '{}') }; }
    catch { return { ...DEFAULT_FILTERS }; }
  });
  useEffect(() => { localStorage.setItem(key, JSON.stringify(filters)); }, [filters, key]);
  return [filters, setFilters] as const;
}
export function AdminDataFilters({ rows, cities, filters, onChange, kind }: { rows: DataRow[]; cities?: string[]; filters: Filters; onChange: (filters: Filters) => void; kind: EntityKind }) {
  const choices = (key: string) => [...new Set(rows.map(row => String(row[key] ?? '')).filter(Boolean))].sort();
  const selectors = [
    { key: 'city' as const, label: kind === 'brands' ? 'City (linked shops)' : 'City', values: cities ?? choices('city') },
    { key: 'country' as const, label: 'Country', values: choices('country') },
    { key: 'category' as const, label: 'Category', values: choices('category') },
    { key: 'active' as const, label: 'Status', values: ['true','false'] },
  ];
  return <div className="space-y-3 mb-4">
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-2">
      {selectors.map(({key,label,values}) => <Select key={key} value={filters[key]} onValueChange={value => onChange({...filters,[key]:value})}>
        <SelectTrigger aria-label={label}><SelectValue placeholder={label} /></SelectTrigger>
        <SelectContent><SelectItem value="all">All {label.toLowerCase()}</SelectItem>{values.map(value => <SelectItem key={value} value={value}>{key === 'active' ? value === 'true' ? 'Active' : 'Inactive / unset' : value}</SelectItem>)}</SelectContent>
      </Select>)}
    </div>
    <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
      {([{key:'noLogo', label:'No logo'}, {key:'noWebsite', label:'No official website'}, {key:'noInstagram', label:'No Instagram'}, {key:'noCategory',label:'No category'}, ...(kind === 'shops' ? [{key:'lowPrecision',label:'Coordinates <8 decimals / missing'}, {key:'duplicateAddress',label:'Shared address'}] : [])] as {key:keyof Filters;label:string}[]).map(({key,label}) => <label key={key} className="flex gap-2 items-center text-sm"><Checkbox checked={filters[key] === true} onCheckedChange={checked => onChange({...filters,[key]:checked === true})}/>{label}</label>)}
      <Button size="sm" variant="ghost" onClick={() => onChange({...DEFAULT_FILTERS})}>Reset filters</Button>
    </div>
  </div>;
}
