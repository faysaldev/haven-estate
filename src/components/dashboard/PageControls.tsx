import { Button } from "@/src/components/ui/button";

interface PageControlsProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
}

export function PageControls({ page, totalPages, onChange }: PageControlsProps) {
  if (totalPages <= 1 && page === 1) return null;

  return (
    <nav aria-label="Pagination" className="flex flex-wrap items-center justify-center gap-3 text-sm text-haven-navy">
      <Button variant="outline" disabled={page === 1} onClick={() => onChange(page - 1)}>
        Previous
      </Button>
      <span aria-live="polite">Page {page} of {Math.max(page, totalPages)}</span>
      <Button variant="outline" disabled={page >= totalPages} onClick={() => onChange(page + 1)}>
        Next
      </Button>
    </nav>
  );
}
