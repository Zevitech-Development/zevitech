import { IconType } from "react-icons";
import { SiClaude, SiGoogle, SiGooglegemini, SiOpenai, SiPerplexity } from "react-icons/si";

import { AioEngineId, AioEngineLogoProps } from "@/interfaces/aio-interfaces";
import { cn } from "@/lib/utils";

const LOGOS: Record<AioEngineId, { icon: IconType; color: string }> = {
  chatgpt: { icon: SiOpenai, color: "text-aio-chatgpt" },
  google: { icon: SiGoogle, color: "text-aio-google" },
  perplexity: { icon: SiPerplexity, color: "text-aio-perplexity" },
  gemini: { icon: SiGooglegemini, color: "text-aio-gemini" },
  claude: { icon: SiClaude, color: "text-aio-claude" },
};

export default function AioEngineLogo({ id, className }: AioEngineLogoProps) {
  const { icon: Icon, color } = LOGOS[id];
  return <Icon aria-hidden="true" className={cn("shrink-0", color, className)} />;
}
