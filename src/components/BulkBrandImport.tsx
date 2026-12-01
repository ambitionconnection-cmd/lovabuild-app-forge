import { AdminCSVImport } from './admin/AdminCSVImport';
export function BulkBrandImport({ onImportComplete }: { onImportComplete: () => void }) {
  return <AdminCSVImport kind="brands" onImportComplete={onImportComplete} />;
}
