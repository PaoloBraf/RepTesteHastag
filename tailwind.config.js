/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    container: {
      center: true,
      padding: { DEFAULT: "1.5rem", sm: "2rem", lg: "3rem", xl: "4rem" },
      screens: { "2xl": "1440px" },
    },
    extend: {
      colors: {
        /* Paleta ARCH STUDIO. Os valores vivem como CSS variables em src/index.css */
        paper: "hsl(var(--paper))" /* #F5F3EF off-white / papel */,
        ink: "hsl(var(--ink))" /* #1A1A1A preto fosco */,
        sand: "hsl(var(--sand))" /* #D9CFC1 bege / areia */,
        stone: "hsl(var(--stone))" /* #8A8580 cinza pedra */,
        earth: "hsl(var(--earth))" /* #6E5C4E terroso de acento */,

        /* Aliases semanticos usados pelos componentes de UI */
        background: "hsl(var(--paper))",
        foreground: "hsl(var(--ink))",
        muted: "hsl(var(--sand))",
        "muted-foreground": "hsl(var(--stone))",
        accent: "hsl(var(--earth))",
        border: "hsl(var(--border))",
        input: "hsl(var(--border))",
        ring: "hsl(var(--earth))",
        destructive: "hsl(var(--destructive))",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "-apple-system", "sans-serif"],
      },
      fontSize: {
        label: ["0.6875rem", { lineHeight: "1.2", letterSpacing: "0.18em" }],
philosophy: ["1.375rem", { lineHeight: "1.75" }],
      },
      letterSpacing: {
        tightest: "-0.045em",
        display: "-0.025em",
        label: "0.18em",
        wider: "0.08em",
      },
      maxWidth: {
        reading: "34rem",
        editorial: "44rem",
      },
      spacing: {
        section: "clamp(5rem, 12vh, 11rem)",
        gutter: "clamp(1.5rem, 5vw, 6rem)",
      },
      transitionTimingFunction: {
        editorial: "cubic-bezier(0.22, 0.61, 0.36, 1)",
      },
      transitionDuration: {
        250: "250ms",
        400: "400ms",
        700: "700ms",
      },
      keyframes: {
        "reveal-up": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scroll-hint": {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.35" },
          "50%": { transform: "translateY(8px)", opacity: "1" },
        },
      },
      animation: {
        "reveal-up": "reveal-up 700ms cubic-bezier(0.22, 0.61, 0.36, 1) both",
        "scroll-hint": "scroll-hint 2.4s ease-in-out infinite",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
