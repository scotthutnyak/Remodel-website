"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: string | HTMLElement,
        options: { sitekey: string; callback: (token: string) => void }
      ) => string;
    };
  }
}

export function TurnstileWidget() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scriptLoaded, setScriptLoaded] = useState(false);
  const [token, setToken] = useState("");
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  useEffect(() => {
    if (!siteKey || !scriptLoaded || !containerRef.current) return;
    if (containerRef.current.dataset.rendered) return;
    containerRef.current.dataset.rendered = "true";
    window.turnstile?.render(containerRef.current, {
      sitekey: siteKey,
      callback: (t: string) => setToken(t),
    });
  }, [scriptLoaded, siteKey]);

  if (!siteKey) {
    return (
      <input type="hidden" name="turnstileToken" value="dev-mode-no-turnstile-configured" />
    );
  }

  return (
    <div>
      <div ref={containerRef} />
      <input type="hidden" name="turnstileToken" value={token} />
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        async
        defer
        onLoad={() => setScriptLoaded(true)}
      />
    </div>
  );
}
