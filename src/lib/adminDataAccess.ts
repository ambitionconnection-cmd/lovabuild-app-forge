import { supabase } from '@/integrations/supabase/client';
import type { DataRow, EntityKind, ImportRow } from './adminDataTools';
import type { TablesInsert, TablesUpdate } from '@/integrations/supabase/types';

export async function loadAdminRows(kind: EntityKind): Promise<DataRow[]> {
  const rows: DataRow[] = [];
  for (let offset = 0; ; offset += 500) {
    const { data, error } = await supabase.from(kind).select('*').order('id').range(offset, offset + 499);
    if (error) throw error;
    rows.push(...data);
    if (data.length < 500) return rows.sort((a,b) => a.name.localeCompare(b.name));
  }
}
export async function applyImportRow(kind: EntityKind, row: ImportRow) {
  if (row.errors.length) throw new Error('Cannot apply an invalid row.');
  const result = kind === 'shops'
    ? row.targetId
      ? await supabase.from('shops').update(row.changes as TablesUpdate<'shops'>).eq('id', row.targetId).select('id').single()
      : await supabase.from('shops').insert(row.changes as TablesInsert<'shops'>).select('id').single()
    : row.targetId
      ? await supabase.from('brands').update(row.changes as TablesUpdate<'brands'>).eq('id', row.targetId).select('id').single()
      : await supabase.from('brands').insert(row.changes as TablesInsert<'brands'>).select('id').single();
  if (result.error) throw result.error;
}
