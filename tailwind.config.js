/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: {
          charcoal: "#0B0E14",
          surface: "#121824",
          elevated: "#182234",
          border: "rgba(255, 255, 255, 0.08)",
          subtle: "rgba(255, 255, 255, 0.04)",
        },
        stamp: {
          emerald: "#059669",
          amber: "#D97706",
          crimson: "#DC2626",
          cobalt: "#2563EB",
        },
        paper: {
          folder: "#EFEAD9",
          folderDark: "#DFD8C2",
          line: "#D2C9AF",
          label: "#2A251D",
        },
      },
      fontFamily: {
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Monaco", "Consolas", "monospace"],
        serif: ["Newsreader", "Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["Geist", "Plus Jakarta Sans", "Inter", "sans-serif"],
      },
      boxShadow: {
        'stamp': '0 0 0 2px currentColor, 0 4px 12px rgba(0,0,0,0.5)',
        'folder': '0 20px 50px rgba(0, 0, 0, 0.7), 0 2px 6px rgba(0, 0, 0, 0.4)',
      },
    },
  },
  plugins: [],
};
