"use client";

import { useEffect } from "react";

export default function AioLayout({ children }: { children: React.ReactNode }) {
  // Keep the Tawk.to chat bubble out of the dark product-style page.
  useEffect(() => {
    window.Tawk_API = window.Tawk_API || {};
    const tawk = window.Tawk_API;
    const hide = () => window.Tawk_API?.hideWidget?.();

    // Tawk.to may finish loading after this page mounts, so hide it again once it does.
    const previousOnLoad = tawk.onLoad;
    tawk.onLoad = () => {
      previousOnLoad?.();
      hide();
    };
    hide();

    return () => {
      tawk.onLoad = previousOnLoad;
      window.Tawk_API?.showWidget?.();
    };
  }, []);

  return <>{children}</>;
}
