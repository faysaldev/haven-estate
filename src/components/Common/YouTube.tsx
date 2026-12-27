"use client";

import { Button } from "@/src/components/ui/button";
import { setCookieChoice, useCookieChoice } from "./CookieNotice";

/** YouTube sets cookies, so nothing is loaded from it until the visitor agrees. */
export function YouTube({ id, title }: { id: string; title: string }) {
  if (useCookieChoice() === "all")
    return (
      <iframe
        title={title}
        src={`https://www.youtube-nocookie.com/embed/${id}`}
        className="aspect-video w-full"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    );
  return (
    <div className="grid aspect-video w-full place-content-center justify-items-center gap-4 px-6 text-center">
      <p className="max-w-sm">This video is on YouTube, which may set cookies when it plays.</p>
      <Button onClick={() => setCookieChoice("all")}>Allow and play</Button>
    </div>
  );
}
