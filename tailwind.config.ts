import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: { extend: { colors: { cream: "#fbf6f1", blush: "#efd8d4", rose: "#c88f91", mocha: "#765653", ink: "#493a38" }, fontFamily: { serif: ["var(--font-serif)"], sans: ["var(--font-sans)"] } } },
  plugins: []
};
export default config;
