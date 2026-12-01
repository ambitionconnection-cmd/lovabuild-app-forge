import { AdminCSVImport } from './admin/AdminCSVImport';
export function BulkShopImport({ onImportComplete }: { onImportComplete: () => void }) {
  return <AdminCSVImport kind="shops" onImportComplete={onImportComplete} />;
}
