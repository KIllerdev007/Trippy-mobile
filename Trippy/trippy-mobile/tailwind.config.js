/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,jsx,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins_400Regular"],
        "poppins-medium": ["Poppins_500Medium"],
        "poppins-semibold": ["Poppins_600SemiBold"],
        "poppins-bold": ["Poppins_700Bold"],
        mochiy: ["MochiyPopOne_400Regular"],
        inter: ["Inter_400Regular"],
        "inter-light": ["Inter_300Light"],
        "inter-semibold": ["Inter_600SemiBold"],
        nunito: ["NunitoSans_400Regular"],
        "nunito-semibold": ["NunitoSans_600SemiBold"],
        "nunito-bold": ["NunitoSans_700Bold"],
      },
      colors: {
        trippy: {
          cream: "#FBF6E9",
          green: "#2E8B57",
          "text-dark": "#101010",
          "text-gray": "#666666",
          "text-brown": "#8B4513",
          "border-gray": "#666666",
          peach: "#FFDAB9",
          pink: "#FFB6C1",
          blue: "#A9B4E5",
          orange: "#D2691E",
        },
      },
    },
  },
  plugins: [],
};

