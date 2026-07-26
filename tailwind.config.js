/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        sans: ["Geist", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        surface: "var(--color-surface)",
        "surface-muted": "var(--color-surface-muted)",
        text: "var(--color-text)",
        "text-muted": "var(--color-text-muted)",
        brand: {
          subtle: "var(--color-brand-subtle)",
          border: "var(--color-brand-border)",
        },
        success: {
          50: "var(--success-subtle)",
          200: "var(--success-border)",
          600: "var(--success)",
          700: "var(--success-text)",
        },
        danger: {
          50: "var(--destructive-subtle)",
          200: "var(--destructive-border)",
          600: "var(--destructive)",
          700: "var(--destructive-text)",
        },
      },
      borderRadius: {
        sm: "var(--radius-sm)",
        md: "var(--radius-md)",
        lg: "var(--radius-lg)",
      },
      boxShadow: {
        sm: "var(--shadow-sm)",
        md: "var(--shadow-md)",
      },
    },
  },
  plugins: [],
};
