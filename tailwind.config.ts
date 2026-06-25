import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: '#04101A',
        abyss: '#071C2C',
        foam: '#EAF3F1',
        coral: '#E2784A',
        glow: '#8FD3E8',
      },
      fontFamily: {
        display: ['var(--font-fraunces)', 'serif'],
        ui: ['var(--font-space-grotesk)', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
export default config;
