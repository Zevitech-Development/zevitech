import type { Config } from "tailwindcss";
import { PluginAPI } from "tailwindcss/types/config";
import tailwindcssAnimate from "tailwindcss-animate";

export default {
  darkMode: ["class"],
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/containers/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/elements/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/sections/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /* AI Calling page brand tokens */
        "ai-blue": "var(--ai-blue)",
        "ai-indigo": "var(--ai-indigo)",
        "ai-cyan": "var(--ai-cyan)",
        "ai-emerald": "var(--ai-emerald)",
        "ai-bg": "var(--ai-bg)",
        "ai-bg2": "var(--ai-bg2)",
        "ai-ink": "var(--ai-ink)",
        "ai-text": "var(--ai-text)",
        "ai-muted": "var(--ai-muted)",
        "ai-line": "var(--ai-line)",
        "ai-panel": "var(--ai-panel)",
        /* Shopify landing page (light) */
        shop: {
          "ink": "var(--shop-ink)",
          "text": "var(--shop-text)",
          "muted": "var(--shop-muted)",
          "line": "var(--shop-line)",
          "line-soft": "var(--shop-line-soft)",
          "soft": "var(--shop-soft)",
          "tint": "var(--shop-tint)",
          "tint-line": "var(--shop-tint-line)",
          "accent": "var(--shop-accent)",
          "accent-hover": "var(--shop-accent-hover)",
          "accent-soft": "var(--shop-accent-soft)",
          "navy": "var(--shop-navy)",
          "navy-card": "var(--shop-navy-card)",
          "navy-line": "var(--shop-navy-line)",
          "navy-text": "var(--shop-navy-text)",
          "navy-muted": "var(--shop-navy-muted)",
          "navy-label": "var(--shop-navy-label)",
          "navy-accent": "var(--shop-navy-accent)",
          "paper": "var(--shop-paper)",
          "quiet": "var(--shop-quiet)",
          "hairline": "var(--shop-hairline)",
          "glass-from": "var(--shop-glass-from)",
          "glass-via": "var(--shop-glass-via)",
          "glass-to": "var(--shop-glass-to)",
          "panel-back": "var(--shop-panel-back)",
          "ic-green-from": "var(--shop-ic-green-from)",
          "ic-green-to": "var(--shop-ic-green-to)",
          "ic-violet-from": "var(--shop-ic-violet-from)",
          "ic-violet-to": "var(--shop-ic-violet-to)",
          "ic-orange-from": "var(--shop-ic-orange-from)",
          "ic-orange-to": "var(--shop-ic-orange-to)",
          "ic-blue-from": "var(--shop-ic-blue-from)",
          "ic-blue-to": "var(--shop-ic-blue-to)",
          "ic-pink-from": "var(--shop-ic-pink-from)",
          "ic-pink-to": "var(--shop-ic-pink-to)",
          "ic-teal-from": "var(--shop-ic-teal-from)",
          "ic-teal-to": "var(--shop-ic-teal-to)",
        },
        /* AIO landing page (dark) */
        aio: {
          bg: "var(--aio-bg)",
          panel: "var(--aio-panel)",
          raised: "var(--aio-raised)",
          line: "var(--aio-line)",
          "line-strong": "var(--aio-line-strong)",
          ink: "var(--aio-ink)",
          text: "var(--aio-text)",
          muted: "var(--aio-muted)",
          accent: "var(--aio-accent)",
          success: "var(--aio-success)",
          warn: "var(--aio-warn)",
          paper: "var(--aio-paper)",
          "paper-ink": "var(--aio-paper-ink)",
          chatgpt: "var(--aio-chatgpt)",
          google: "var(--aio-google)",
          perplexity: "var(--aio-perplexity)",
          gemini: "var(--aio-gemini)",
          claude: "var(--aio-claude)",
        },
        background: "var(--background)",
        "secondary-background": "var(--secondary-background)",
        foreground: "var(--foreground)",
        heading: "var(--heading)",
        paragraph: "var(--paragraph)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
          hover: "var(--primary-hover)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
          hover: "var(--secondary-hover)",
        },
        tertiary: {
          DEFAULT: "var(--tertiary)",
          foreground: "var(--tertiary-foreground)",
          hover: "var(--tertiary-hover)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
          hover: "var(--muted-hover)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      fontFamily: {
        heading: ["var(--font-coolvetica)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        sora: ["var(--font-sora)", "sans-serif"],
        mono: ["var(--font-space-mono)", "monospace"],
      },
      backgroundImage: {
        pattern: "url('/images/pattern-img.webp')",
        "home-page-contact": "url('/images/home-page-contact-img.jpg')",
        "campaign-cta": "url('/images/campaign-cta-img.jpg')",
        "faq-img": "url('/images/faq-img.webp')",
        "logo-hero": "url('/images/logo-landing-hero.jpg')",
      },
      screens: {
        xs: "400px",
        sm: "480px",
        md: "768px",
        lg: "1024px",
        xl: "1440px",
        "2xl": "1536px",
      },
      // Named durations: arbitrary duration-[…] values are dropped because
      // tailwindcss-animate also defines duration-* utilities.
      transitionDuration: {
        "1200": "1200ms",
        "16000": "16000ms",
        "20000": "20000ms",
      },
      keyframes: {
        "shop-column": {
          from: { transform: "translateY(0)" },
          to: { transform: "translateY(-50%)" },
        },
        "shop-orbit": {
          from: { transform: "rotateY(0deg)" },
          to: { transform: "rotateY(360deg)" },
        },
        "shop-float": {
          "0%, 100%": { transform: "translateY(0) rotate(0deg)" },
          "50%": { transform: "translateY(-9px) rotate(-1.2deg)" },
        },
        "shop-dash": {
          "0%": { strokeDashoffset: "26", opacity: "0" },
          "8%, 55%": { opacity: "1" },
          "70%, 100%": { strokeDashoffset: "-330", opacity: "0" },
        },
        "shop-twinkle": {
          "0%, 100%": { transform: "scale(1) rotate(0deg)" },
          "50%": { transform: "scale(0.78) rotate(45deg)" },
        },
        "shop-eq": {
          "0%, 100%": { transform: "scaleY(1)" },
          "50%": { transform: "scaleY(0.45)" },
        },
        "shop-page-scroll": {
          "0%, 12%": { transform: "translateY(0)" },
          "48%, 58%": { transform: "translateY(var(--shop-scroll-distance))" },
          "92%, 100%": { transform: "translateY(0)" },
        },
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        spotlight: {
          "0%": {
            opacity: "0",
            transform: "translate(-50%, -40%) rotate(0deg)",
          },
          "20%": {
            opacity: "1",
            transform: "translate(-50%, -40%) rotate(0deg)",
          },
          "50%": {
            transform: "translate(-50%, -40%) rotate(3deg)",
          },
          "100%": {
            transform: "translate(-50%, -40%) rotate(-3deg)",
          },
        },
        spinY: {
          "100%": { transform: "rotateY(360deg)" },
        },
        "marquee-left": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-33.333%)" },
        },
        "marquee-right": {
          "0%": { transform: "translateX(-33.333%)" },
          "100%": { transform: "translateX(0)" },
        },
        "marquee-up": {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-50%)" },
        },
        "marquee-down": {
          "0%": { transform: "translateY(-50%)" },
          "100%": { transform: "translateY(0)" },
        },
        "grid-move": {
          "0%": { backgroundPosition: "0 0, 0 0" },
          "100%": { backgroundPosition: "70px 70px, -70px -70px" },
        },
        /* AI Calling page keyframes */
        "ai-blink": {
          "50%": { opacity: "0.3" },
        },
        "ai-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.5" },
          "100%": { transform: "scale(1.25)", opacity: "0" },
        },
        "ai-float": {
          "50%": { transform: "translateY(-8px)" },
        },
        "ai-scroll": {
          to: { transform: "translateX(-50%)" },
        },
        "ai-typing": {
          "0%, 100%": { opacity: "0.3", transform: "translateY(0)" },
          "50%": { opacity: "1", transform: "translateY(-3px)" },
        },
        "ai-wave": {
          "0%, 100%": { transform: "scaleY(0.4)" },
          "50%": { transform: "scaleY(1)" },
        },
        "ai-bar-grow": {
          from: { transform: "scaleY(0)" },
          to: { transform: "scaleY(1)" },
        },
        /* AIO landing page keyframes */
        "aio-caret": {
          "50%": { opacity: "0" },
        },
        "aio-demo-enter": {
          from: {
            opacity: "0",
            transform: "perspective(1800px) translateY(80px) rotateX(14deg) scale(0.96)",
          },
          to: {
            opacity: "1",
            transform: "perspective(1800px) translateY(0) rotateX(0) scale(1)",
          },
        },
        "aio-edge-shine": {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(220%)" },
        },
        "aio-shimmer": {
          "0%": { backgroundPosition: "200% 0" },
          "100%": { backgroundPosition: "-200% 0" },
        },
        "aio-beam-x": {
          "0%": { transform: "translateX(-100%)" },
          "100%": { transform: "translateX(400%)" },
        },
        "aio-pulse-dot": {
          "0%, 100%": { opacity: "0.35", transform: "scale(0.85)" },
          "50%": { opacity: "1", transform: "scale(1)" },
        },
        "aio-grid-walk": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "48px 48px" },
        },
        "aio-progress": {
          from: { transform: "scaleX(0)" },
          to: { transform: "scaleX(1)" },
        },
      },
      animation: {
        "shop-orbit": "shop-orbit 48s linear infinite",
        "shop-column": "shop-column 40s linear infinite",
        "shop-float": "shop-float 6s ease-in-out infinite",
        "shop-dash": "shop-dash 5.5s cubic-bezier(.45,0,.3,1) 2.6s infinite both",
        "shop-twinkle": "shop-twinkle 4s ease-in-out 2s infinite",
        "shop-eq": "shop-eq 1.2s ease-in-out infinite",
        "shop-page-scroll": "shop-page-scroll 26s ease-in-out infinite",
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        spotlight: "spotlight 5s ease-in-out infinite",
        spinY: "spinY 2s ease-in-out infinite",
        "marquee-left": "marquee-left linear infinite",
        "marquee-right": "marquee-right linear infinite",
        "marquee-up": "marquee-up linear infinite",
        "marquee-down": "marquee-down linear infinite",
        "grid-move": "grid-move 20s linear infinite",
        "ai-blink": "ai-blink 1.4s infinite",
        "ai-ring": "ai-ring 2s infinite",
        "ai-float": "ai-float 5s ease-in-out infinite",
        "ai-scroll": "ai-scroll 28s linear infinite",
        "ai-typing": "ai-typing 1s infinite",
        "ai-wave": "ai-wave 0.85s infinite ease-in-out",
        "aio-caret": "aio-caret 1s steps(1) infinite",
        "aio-demo-enter": "aio-demo-enter 1.4s cubic-bezier(0.16, 1, 0.3, 1) 0.35s both",
        "aio-edge-shine": "aio-edge-shine 2.6s ease-in-out 1.2s 1 both",
        "aio-shimmer": "aio-shimmer 2.2s linear infinite",
        "aio-beam-x": "aio-beam-x 3.2s ease-in-out infinite",
        "aio-pulse-dot": "aio-pulse-dot 1.1s ease-in-out infinite",
        "aio-grid-walk": "aio-grid-walk 6s linear infinite",
        "aio-progress": "aio-progress linear both",
      },
    },
  },

  plugins: [
    function ({ addComponents }: PluginAPI) {
      addComponents({
        ".layout-standard": {
          maxWidth: "1536px",
          width: "90%",
          marginLeft: "auto",
          marginRight: "auto",
        },

        ".page-layout-standard": {
          display: "flex",
          flexDirection: "column",
          gap: "4rem",
        },

        ".hero-section-layout-standard": {
          paddingTop: "7rem",
        },

        ".section-padding-standard": {
          paddingTop: "2rem",
          paddingBottom: "2rem",

          "@screen lg": {
            paddingTop: "3rem",
            paddingBottom: "3rem",
          },
        },

        ".section-margin-standard": {
          marginTop: "3rem",
          marginBottom: "3rem",

          "@screen lg": {
            marginTop: "4rem",
            marginBottom: "4rem",
          },
        },

        ".animation-standard": {
          transition: "all 0.3s ease-in-out",
        },

        ".flex-center": {
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        },
      });
    },

    tailwindcssAnimate,
    require("tailwindcss-animate"),
  ],
} satisfies Config;
