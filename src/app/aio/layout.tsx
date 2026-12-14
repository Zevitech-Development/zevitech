"use client";

import { useEffect } from "react";

export default function AioLayout({ children }: { children: React.ReactNode }) {
  // Keep the LiveChat bubble out of the dark product-style page.
  useEffect(() => {
    const hide = () => window.LiveChatWidget?.call("hide");
    hide();
    const id = setTimeout(hide, 2500);
    return () => {
      clearTimeout(id);
      window.LiveChatWidget?.call("minimize");
    };
  }, []);

  return <>{children}</>;
}
