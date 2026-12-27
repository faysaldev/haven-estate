"use client";

import { useState } from "react";
import Image from "next/image";
import { Loader2, TriangleAlert } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/src/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/src/components/ui/dialog";
import { apiError } from "@/src/utils/apiError";

export interface Confirmation {
  title: string;
  text: string;
  button: string;
  done: string;
  run: () => Promise<unknown>;
  // Shows exactly what is affected.
  about?: { name: string; note?: string; image?: string };
}

export function ConfirmDialog({ ask, onClose }: { ask?: Confirmation; onClose: () => void }) {
  const [busy, setBusy] = useState(false);
  const confirm = async () => {
    if (!ask) return;
    setBusy(true);
    try {
      await ask.run();
      toast.success(ask.done);
      onClose();
    } catch (error) {
      toast.error(apiError(error, "That did not work. Try again."));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Dialog open={!!ask} onOpenChange={(open) => !open && !busy && onClose()}>
      {ask && (
        <DialogContent showCloseButton={false} className="gap-5 rounded-2xl border-haven-navy/10 bg-white sm:max-w-md">
          <div className="flex items-start gap-4">
            <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-600">
              <TriangleAlert className="size-6" />
            </span>
            <div className="space-y-1.5">
              <DialogTitle className="text-xl font-sans text-haven-navy">{ask.title}</DialogTitle>
              <DialogDescription className="text-haven-muted">{ask.text}</DialogDescription>
            </div>
          </div>
          {ask.about && (
            <div className="flex items-center gap-4 rounded-xl bg-haven-mist p-3">
              {ask.about.image && (
                <Image src={ask.about.image} alt="" width={96} height={72} className="h-16 w-20 shrink-0 rounded-lg object-cover" />
              )}
              <div className="min-w-0 text-sm wrap-anywhere">
                <p className="font-semibold text-haven-navy">{ask.about.name}</p>
                {ask.about.note && <p className="text-haven-muted">{ask.about.note}</p>}
              </div>
            </div>
          )}
          <div className="grid grid-cols-2 gap-3">
            <Button variant="outline" className="h-11 rounded-xl" disabled={busy} onClick={onClose}>Go Back</Button>
            <Button className="h-11 rounded-xl bg-red-600 text-white hover:bg-red-700" disabled={busy} onClick={confirm}>
              {busy && <Loader2 className="animate-spin" />} {ask.button}
            </Button>
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
