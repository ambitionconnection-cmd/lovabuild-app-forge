import { useRef, useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from '@/components/ui/table';
import { AlertDialog, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogContent, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from '@/components/ui/alert-dialog';
import { Download, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { planImport, downloadCSV, type ImportRow, type EntityKind } from '@/lib/adminDataTools';
import { loadAdminRows, applyImportRow } from '@/lib/adminDataAccess';

export function AdminCSVImport({ kind, onImportComplete }: { kind: EntityKind; onImportComplete: () => void }) {
  const file = useRef<HTMLInputElement>(null);
  const [rows,setRows] = useState<ImportRow[]>([]);
  const [selected,setSelected] = useState<Set<number>>(new Set());
  const [busy,setBusy] = useState(false);
  const [confirm,setConfirm] = useState(false);
  const [completed,setCompleted] = useState<Set<number>>(new Set());
  const [failure,setFailure] = useState<string | null>(null);
  const chosen = rows.filter(row => selected.has(row.rowNumber) && !row.errors.length && !completed.has(row.rowNumber));
  const chooseFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const upload = event.target.files?.[0];
    event.target.value = '';
    if (!upload) return;
    setBusy(true); setRows([]); setSelected(new Set()); setCompleted(new Set()); setFailure(null);
    try {
      const [text,existing,brands] = await Promise.all([upload.text(),loadAdminRows(kind), kind === 'shops' ? loadAdminRows('brands') : Promise.resolve([])]);
      const preview = planImport(kind,text,existing,brands);
      setRows(preview); setSelected(new Set(preview.filter(row => !row.errors.length).map(row => row.rowNumber)));
    } catch (error) { setFailure(error instanceof Error ? error.message : 'Unable to read CSV.'); }
    finally { setBusy(false); }
  };
  const apply = async () => {
    if (busy || !chosen.length) return;
    setConfirm(false); setBusy(true);
    const succeeded = new Set<number>();
    const failures = new Map<number,string>();
    for (const row of chosen) {
      try { await applyImportRow(kind,row); succeeded.add(row.rowNumber); }
      catch(error) { failures.set(row.rowNumber,error instanceof Error ? error.message : String((error as {message?:string})?.message ?? 'Write failed')); }
    }
    setCompleted(previous => new Set([...previous,...succeeded]));
    setRows(previous => previous.map(row => failures.has(row.rowNumber) ? {...row,errors:[`Apply failed: ${failures.get(row.rowNumber)}`]} : row));
    setBusy(false);
    if (failures.size) toast.error(`${succeeded.size} applied; ${failures.size} failed. Review row errors.`);
    else toast.success(`${succeeded.size} ${kind} applied.`);
    if (succeeded.size) { window.dispatchEvent(new CustomEvent(`admin:${kind}-changed`)); onImportComplete(); }
  };
  return <Card><CardHeader><CardTitle>Bulk Import {kind === 'shops' ? 'Shops' : 'Brands'}</CardTitle></CardHeader><CardContent className="space-y-4">
    <div className="flex flex-wrap gap-2"><Button variant="outline" size="sm" onClick={() => downloadCSV(kind,[],true)}><Download className="w-4 h-4 mr-2"/>Download Template</Button><Button size="sm" disabled={busy} onClick={() => file.current?.click()}><Upload className="w-4 h-4 mr-2"/>{busy ? 'Working…' : 'Select CSV File'}</Button><input ref={file} type="file" accept=".csv,text/csv" className="hidden" aria-label={`Import ${kind} CSV`} onChange={chooseFile}/></div>
    {failure && <p role="alert" className="text-sm text-destructive">{failure}</p>}
    {!!rows.length && <>
      <div className="flex flex-wrap gap-2" role="status"><Badge variant="outline">{rows.filter(r => r.action === 'new' && !r.errors.length).length} new</Badge><Badge variant="outline">{rows.filter(r => r.action === 'updated' && !r.errors.length).length} updated</Badge><Badge variant="secondary">{rows.filter(r => r.errors.length).length} errors</Badge></div>
      <div className="max-h-96 overflow-auto border rounded-md"><Table><TableHeader><TableRow><TableHead><Checkbox aria-label="Select all valid import rows" disabled={busy} checked={chosen.length > 0 && chosen.length === rows.filter(row => !row.errors.length && !completed.has(row.rowNumber)).length} onCheckedChange={checked => setSelected(new Set(checked ? rows.filter(row => !row.errors.length && !completed.has(row.rowNumber)).map(row => row.rowNumber) : []))}/></TableHead><TableHead>CSV row</TableHead><TableHead>Name</TableHead><TableHead>Action</TableHead><TableHead>Fields to write</TableHead><TableHead>Result / errors</TableHead></TableRow></TableHeader><TableBody>
      {rows.map(row => <TableRow key={row.rowNumber}><TableCell><Checkbox aria-label={`Select CSV row ${row.rowNumber}`} disabled={busy || !!row.errors.length || completed.has(row.rowNumber)} checked={selected.has(row.rowNumber)} onCheckedChange={checked => setSelected(prev => { const next = new Set(prev); if (checked) next.add(row.rowNumber); else next.delete(row.rowNumber); return next; })}/></TableCell><TableCell>{row.rowNumber}</TableCell><TableCell>{row.name}</TableCell><TableCell>{row.action}</TableCell><TableCell className="text-xs max-w-md"><div className="break-words">{Object.entries(row.changes).map(([key,value]) => `${key}: ${String(value)}`).join(' · ')}</div></TableCell><TableCell className={row.errors.length ? 'text-destructive' : 'text-muted-foreground'}>{completed.has(row.rowNumber) ? 'Applied' : row.errors.join(' ') || 'Ready'}</TableCell></TableRow>)}
      </TableBody></Table></div>
      <Button disabled={busy || !chosen.length} onClick={() => setConfirm(true)}>Review & apply {chosen.length} selected rows</Button>
    </>}
    <AlertDialog open={confirm} onOpenChange={setConfirm}><AlertDialogContent><AlertDialogHeader><AlertDialogTitle>Confirm CSV changes</AlertDialogTitle><AlertDialogDescription>Create {chosen.filter(row => row.action === 'new').length} and update {chosen.filter(row => row.action === 'updated').length} {kind}? Only supplied, non-empty fields will be written; blank cells leave existing values unchanged. Invalid rows are excluded.</AlertDialogDescription></AlertDialogHeader><AlertDialogFooter><AlertDialogCancel>Cancel</AlertDialogCancel><AlertDialogAction onClick={apply}>Confirm & apply</AlertDialogAction></AlertDialogFooter></AlertDialogContent></AlertDialog>
  </CardContent></Card>;
}
