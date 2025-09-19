/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx,html}"],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB",
        secondary: "#F59E0B",
        success: "#F59E0B",
        error: "#EF4444",
        surface: "#ffffff",
        basebg: "#f9fafb",
        basetext: "#111827"
      },
      boxShadow: {
        soft: "0 4px 16px rgba(0,0,0,0.06)",
        softer: "0 2px 8px rgba(0,0,0,0.05)",
      },
      borderRadius: {
        xl: "14px"
      }
    },
  },
  plugins: [],
};
