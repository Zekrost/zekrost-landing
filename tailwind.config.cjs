/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.ts"],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1080px",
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
          rule: "#D9D7CE",
          control: "#73736B",
          signal: "#FF6B35",
          link: "#A3320C",
          action: "#191916",
          hover: "#363630",
          "dark-bg": "#171715",
          "dark-panel": "#22221F",
          "dark-ink": "#F7F5EF",
          "dark-secondary": "#BFBEBA",
          "dark-rule": "#41413C",
          "dark-control": "#91918A",
          "dark-link": "#FF936C",
          "dark-hover": "#FF865A",
        },
        elur: {
          cobalt: "#2563EB",
          "cobalt-light": "#60A5FA",
        },
        verdict: {
          pass: "#146C43",
          "pass-bg": "#EAF4EE",
          fail: "#A61B1B",
          "fail-bg": "#F9ECEC",
          pending: "#765000",
          "pending-bg": "#F7EFDF",
        },
      },
      fontFamily: {
        title: ["Manrope", "system-ui", "sans-serif"],
        sans: ["IBM Plex Sans", "system-ui", "sans-serif"],
        mono: ["DM Mono", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
