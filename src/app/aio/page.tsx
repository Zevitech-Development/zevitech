import { Metadata } from "next";

import { GetPageMetadata } from "@/utils/meta-data";
import AioPage from "@/containers/landing-page/aio-page";

export const metadata: Metadata = GetPageMetadata({
  title: "AI Optimization (AIO) Agency | Get Recommended by ChatGPT & Google AI | Zevitech",
  description:
    "Zevitech's AIO team gets your brand named and cited in ChatGPT, Google AI Overviews, Perplexity, Gemini and Claude — with clear monthly reporting. Start with a free AI visibility audit.",
  path: "/aio",
});

export default function AioLandingPage() {
  return <AioPage />;
}
