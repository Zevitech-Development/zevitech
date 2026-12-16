"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { ShopifyLpPackageContextValue } from "@/interfaces/shopify-lp-interfaces";

const FORM_ANCHOR = "#quote";

const ShopifyLpPackageContext = createContext<ShopifyLpPackageContextValue>({
  selectedPackage: "",
  choosePackage: () => undefined,
  isFormOpen: false,
  openForm: () => undefined,
  setFormOpen: () => undefined,
});

export function ShopifyLpPackageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [selectedPackage, setSelectedPackage] = useState("");
  const [isFormOpen, setFormOpen] = useState(false);

  const choosePackage = useCallback(
    (name: string) => setSelectedPackage(name),
    [],
  );

  const openForm = useCallback((source: string) => {
    setFormOpen(true);
    window.gtag?.("event", "shopify_form_open", { source });
  }, []);

  // Every "#quote" link on the page (header, pricing, final CTA, mobile bar)
  // opens the project form popup instead of jumping to an anchor.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey
      )
        return;
      const link = (event.target as Element | null)?.closest?.(
        `a[href="${FORM_ANCHOR}"]`,
      );
      if (!link) return;
      event.preventDefault();
      openForm(
        link.getAttribute("data-form-source") ||
          link.textContent?.trim().slice(0, 40) ||
          "link",
      );
    };
    document.addEventListener("click", onClick);
    if (window.location.hash === FORM_ANCHOR) openForm("url");
    return () => document.removeEventListener("click", onClick);
  }, [openForm]);

  const value = useMemo(
    () => ({
      selectedPackage,
      choosePackage,
      isFormOpen,
      openForm,
      setFormOpen,
    }),
    [selectedPackage, choosePackage, isFormOpen, openForm],
  );

  return (
    <ShopifyLpPackageContext.Provider value={value}>
      {children}
    </ShopifyLpPackageContext.Provider>
  );
}

export const useShopifyLpPackage = () => useContext(ShopifyLpPackageContext);
