/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/ui/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/utils/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#3B8C27",
        background: "var(--background)",
        foreground: "var(--foreground)",
        textGray: "#818995",
        btnPrimaryBg: "#3B8C27",
        btnSecondaryBg: "#000000",
        darkGreen: "#21750D",
        white: "#FFFFFF",
        greenPrimary: "#1ba78f",
        lightBlack: "#1B2C3F",
        lightGray: "#EDEEF1",
        gray: "#EBF0F4",
        textLight: "#717B87",
        inputBorder: "#E4E9F4",    
        textRed: "#FF1A27",   
        lightGreen: "#EAF7F7",
        dark: "#525E6F",
        dark2: "#2D394B",
        textPrimary: "#2CAEA6",        
      },
      fontSize: {
        13: '13px',
        25: '25px',
        35: '35px',
      },
      fontFamily: {
        montserrat: ["Montserrat", "sans-serif"],
      },
      padding: {
        'p10': '10px',
        'p15': '15px',
      }
    },
  },
  plugins: [],
};
