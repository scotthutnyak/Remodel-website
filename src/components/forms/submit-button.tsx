"use client";

import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";

export function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <Button size="lg" disabled={pending} aria-busy={pending}>
      {pending ? "Submitting…" : children}
    </Button>
  );
}
