/** @type {import('tailwindcss').Config} */



module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    // Or if using `src` directory:
    // "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
       colors: {
  backgroundAppRgb: "#F4F5F7",
  primary900: "#4A6DFF",
  primary800: "#5C7CFF",
  primary700: "#6E8AFF",
  primary600: "#8099FF",
  primary500: "#92A7FF",
  primary400: "#A4B6FF",
  primary300: "#B7C5FF",
  primary200: "#C9D3FF",
  primary100: "#DBE2FF",
  primary50:  "#E4DFFF",
  secondary900: "#2A2D53",
  secondary800: "#3F4264",
  secondary700: "#555775",
  secondary600: "#6A6C87",
  secondary500: "#7F8198",
  secondary400: "#9496A9",
  secondary300: "#AAABBA",
  secondary200: "#BFC0CB",
  secondary100: "#D4D5DD",
  secondary50:  "#DFDFE5",
  success: "#00C073",
  warning: "#FF9900",
  error: "#FF4757",
  red500: "#EF4444",
  red300: "#FCA5A5",
},     
 fontFamily: {
        sans: ["var(--font-vazir)", ...fontFamily.sans],
      },
    },
  },
  plugins: [],
}