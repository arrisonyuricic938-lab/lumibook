import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f6f4ee",
        ink: "#151515",
        muted: "#5f5b53",
        showcase: "#20201e"
      },
      borderRadius: {
        panel: "8px"
      }
    }
  }
};

export default config;
