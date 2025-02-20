import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "var(--primary)",
        secondary: "var(--secondary)",
        accent: "var(--accent)",
        background: "var(--background)",
        'dark-accent': "var(--dark-accent)",
      },
      fontFamily: {
        'bauhaus': ['ITC Bauhaus', 'sans-serif'],
        'futura': ['Futura', 'sans-serif'],
        'rasputin': ['Rasputin', 'sans-serif'],
      },
      spacing: {
        'safe': 'env(safe-area-inset-top)'
      }
    },
  },
  plugins: [],
} satisfies Config;
