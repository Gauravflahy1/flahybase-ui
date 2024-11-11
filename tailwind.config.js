/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/ui/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        textGray: "#818995",
        btnPrimaryBg: "#3B8C27",
        btnSecondaryBg: "#000000",
        white: "#FFFFFF",
        greenPrimary: '#1ba78f',
      },
    },
  },
  plugins: [],
};
