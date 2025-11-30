const plugin = require("tailwindcss/plugin");
const { extendedColor } = require("./src/utils/helpers/extendedColors");

module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: extendedColor,
      screens: {
        xs: "560px",
        xxs: "440px",
      },
      boxShadow: {
        "offset-purple": "5px 5px 0px 0px #7147C4",
        "offset-yellow-blue": "5px 5px 0px 0px #FFE32C, -5px -5px 0px 0px #3578FF",
        "offset-blue": "10px 10px 0px 0px #0C5DFF",
      },
      fontFamily: {
        "geologica-bold": ["var(--font-geologica-bold)"],
        "geologica-semibold": ["var(--font-geologica-semibold)"],
        "geologica-light": ["var(--font-geologica-light)"],
        "geologica-regular": ["var(--font-geologica-regular)"],
        "geologica-medium": ["var(--font-geologica-medium)"],
        "komikazoom-regular": ["var(--font-komikazoom-regular)"],
      },
    },
  },
  plugins: [],
};
