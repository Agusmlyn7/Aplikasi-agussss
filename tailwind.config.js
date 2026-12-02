module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.html'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        obsidian: '#09090b',
        surface: '#111115',
        borderDark: '#1f1f27',
        indigoGlow: '#5b5bf6',
        indigoHover: '#4f4fe5',
      },
    },
  },
};
