import * as DialogPrimitive from "@radix-ui/react-dialog";
import { XIcon } from "lucide-react";

interface DrawerProps {
  title: string;
  subtitle?: React.ReactNode;
  open: boolean;
  onClose: () => void;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

// Slides in from the right. The heading and the footer stay in place while the details scroll.
export function Drawer({ title, subtitle, open, onClose, children, footer }: DrawerProps) {
  return (
    <DialogPrimitive.Root open={open} onOpenChange={(next) => !next && onClose()}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/50 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 duration-300" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          className="fixed inset-y-0 right-0 z-50 flex w-full max-w-xl flex-col bg-white text-haven-navy shadow-2xl outline-none duration-300 sm:rounded-l-2xl data-[state=open]:animate-in data-[state=open]:slide-in-from-right data-[state=closed]:animate-out data-[state=closed]:slide-out-to-right motion-reduce:animate-none"
        >
          <header className="flex items-start justify-between gap-4 border-b border-haven-navy/10 p-5 sm:px-6">
            <div className="min-w-0">
              <DialogPrimitive.Title className="text-xl font-sans font-semibold wrap-anywhere">{title}</DialogPrimitive.Title>
              {subtitle && <div className="mt-1 text-sm text-haven-muted wrap-anywhere">{subtitle}</div>}
            </div>
            <DialogPrimitive.Close aria-label="Close" className="shrink-0 rounded-xl p-2 text-haven-muted transition-colors hover:bg-haven-mist hover:text-haven-navy">
              <XIcon className="size-5" />
            </DialogPrimitive.Close>
          </header>
          <div className="flex-1 space-y-6 overflow-y-auto overscroll-contain p-5 sm:px-6">{children}</div>
          {footer && <footer className="flex flex-wrap justify-end gap-3 border-t border-haven-navy/10 p-5 sm:px-6">{footer}</footer>}
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
