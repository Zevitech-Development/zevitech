import React from "react";
import { Metadata } from "next";

import ShopifyPage from "@/containers/landing-page/shopify-page";

import { shopifyLpMeta } from "@/content/landing/shopify-page-content";
import { GetPageMetadata } from "@/utils/meta-data";

export const metadata: Metadata = GetPageMetadata(shopifyLpMeta);

function ShopifyDevelopment() {
  return <ShopifyPage />;
}

export default ShopifyDevelopment;
