module.exports = {
  content: ["./**/*.html", "./*.html","./js/ui.js"],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          '"Segoe UI"',
          "-apple-system",
          "BlinkMacSystemFont",
          "Roboto",
          "sans-serif",
        ],
      },
      colors: {
        winText: "#1a1a1a",
        winSecondaryText: "#666666",
        winLink: "#0066cc",
        winBg: "#ffffff",
        winSecondaryBg: "#f0f0f0",
        winHover: "#e6e6e6",
        winSelected: "#d4e3f7",
        winBorder: "#d0d0d0",
        winAccent: "#0078d4",
      },
    },
  },
};
