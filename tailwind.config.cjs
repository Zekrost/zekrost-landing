/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.ts"],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      colors: {
        zk: {
          paper: "#F7F5EF",
          panel: "#FFFFFF",
          ink: "#191916",
          secondary: "#585852",
          rule: "#D6D3CA",
          control: "#73736B",
          signal: "#FF6B35",
          "ink-orange": "#A3320C",
          link: "#A3320C",
          action: "#191916",
          hover: "#363631",
          "dark-bg": "#191916",
          "dark-panel": "#242421",
          "dark-ink": "#F7F5EF",
          "dark-secondary": "#BFBEBA",
          "dark-rule": "#363631",
          "dark-control": "#91918A",
          "dark-link": "#FF936C",
          "dark-hover": "#FF936C",
        },
      },
      fontFamily: {
        title: ["Montserrat", "Arial", "sans-serif"],
        sans: ["Lato", "Arial", "sans-serif"],
        mono: ["DejaVu Sans Mono", "ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
      },
    },
  },
  plugins: [],
};
