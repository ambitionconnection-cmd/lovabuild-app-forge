import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableHeader, TableBody, TableHead, TableRow, TableCell } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { DEFAULT_FILTERS, duplicateAddressIds, empty, lowPrecision, type DataRow, type Filters } from '@/lib/adminDataTools';

export function ShopDataHealth({ shops, onFilter }: { shops: DataRow[]; onFilter: (filter: Filters) => void }) {
  const active = shops.filter(row => row.is_active === true);
  const duplicates = duplicateAddressIds(active);
  const cities = [...new Set(active.map(row => String(row.city ?? '')))].sort();
  const metrics = [
    {label:'Active shops', key:null, test: (_row: DataRow) => true},
    {label:'Missing logo',key:'noLogo',test:(row:DataRow) => empty(row.logo_url)},
    {label:'Missing website',key:'noWebsite',test:(row:DataRow) => empty(row.official_site)},
    {label:'Missing category',key:'noCategory',test:(row:DataRow) => empty(row.category)},
    {label:'Coordinates <8 decimals / missing',key:'lowPrecision',test:lowPrecision},
    {label:'Shared address',key:'duplicateAddress',test:(row:DataRow) => duplicates.has(row.id)},
  ] as const;
  return <Card className="mb-4"><CardHeader><CardTitle>Data Health — active shops by city</CardTitle></CardHeader><CardContent>
    <div className="max-h-80 overflow-auto border rounded-md"><Table><TableHeader><TableRow><TableHead>City</TableHead>{metrics.map(metric => <TableHead key={metric.label}>{metric.label}</TableHead>)}</TableRow></TableHeader><TableBody>
      {cities.map(city => { const rows = active.filter(row => row.city === city); return <TableRow key={city}><TableCell>{city || 'Unset'}</TableCell>{metrics.map(metric => <TableCell key={metric.label}><Button variant="link" size="sm" aria-label={`${city}: ${metric.label}`} onClick={() => onFilter({...DEFAULT_FILTERS,city,active:'true',...(metric.key ? {[metric.key]:true} : {})})}>{rows.filter(metric.test).length}</Button></TableCell>)}</TableRow>; })}
      {!cities.length && <TableRow><TableCell colSpan={7}>No active shops</TableCell></TableRow>}
    </TableBody></Table></div>
    <p className="text-xs text-muted-foreground mt-3">Coordinates are stored at 8 decimal places; trailing zeroes count. Shared addresses are matched within the same city and country; counts represent shops, not address groups.</p>
  </CardContent></Card>;
}
