"use client";

import { Loader2, type LucideIcon } from "lucide-react";
import { Button } from "@/src/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/src/components/ui/dialog";

interface FormModalProps {
  icon: LucideIcon;
  title: string;
  text: string;
  button: string;
  busy: boolean;
  open: boolean;
  wide?: boolean;
  children: React.ReactNode;
  onSubmit: (form: FormData) => void;
  onClose: () => void;
}

/** A form with a fixed heading and buttons. Only the fields between them scroll. */
export function FormModal({ icon: Icon, title, text, button, busy, open, wide, children, onSubmit, onClose }: FormModalProps) {
  return (
    <Dialog open={open} onOpenChange={(next) => !next && !busy && onClose()}>
      <DialogContent
        // A stray click outside must not throw away a half-filled form.
        onInteractOutside={(event) => event.preventDefault()}
        className={"flex max-h-[92dvh] flex-col gap-0 overflow-hidden rounded-2xl border-haven-navy/10 bg-white p-0 " + (wide ? "sm:max-w-2xl" : "sm:max-w-lg")}
      >
        <header className="flex items-center gap-4 border-b border-haven-navy/10 p-5 pr-12 sm:p-6 sm:pr-12">
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-haven-action/10 text-haven-action">
            <Icon className="size-6" />
          </span>
          <div className="space-y-1">
            <DialogTitle className="text-xl font-sans text-haven-navy">{title}</DialogTitle>
            <DialogDescription className="text-haven-muted">{text}</DialogDescription>
          </div>
        </header>
        <form
          className="flex min-h-0 flex-1 flex-col"
          onSubmit={(event) => {
            event.preventDefault();
            if (!busy) onSubmit(new FormData(event.currentTarget));
          }}
        >
          <div className="min-h-0 flex-1 space-y-5 overflow-y-auto p-5 sm:p-6">{children}</div>
          <footer className="flex items-center justify-between gap-3 border-t border-haven-navy/10 p-5 sm:px-6">
            <Button type="button" variant="outline" className="h-11 rounded-xl px-6" disabled={busy} onClick={onClose}>Cancel</Button>
            <Button type="submit" className="h-11 rounded-xl px-6" disabled={busy}>
              {busy && <Loader2 className="animate-spin" />} {busy ? "Saving…" : button}
            </Button>
          </footer>
        </form>
      </DialogContent>
    </Dialog>
  );
}
