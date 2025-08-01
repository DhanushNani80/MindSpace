module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./src/**/*.{html,js}"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Calming teal-blue for trust and communication
        primary: {
          50: "#F0F9FF", // teal-50
          100: "#E0F2FE", // teal-100
          200: "#BAE6FD", // teal-200
          300: "#7DD3FC", // teal-300
          400: "#38BDF8", // teal-400
          500: "#4A90A4", // teal-500
          600: "#4A90A4", // teal-600 - main primary
          700: "#0369A1", // teal-700
          800: "#075985", // teal-800
          900: "#0C4A6E", // teal-900
          DEFAULT: "#4A90A4", // teal-600
        },
        
        // Secondary Colors - Gentle sage green for healing
        secondary: {
          50: "#F0FDF4", // green-50
          100: "#DCFCE7", // green-100
          200: "#BBF7D0", // green-200
          300: "#86EFAC", // green-300
          400: "#4ADE80", // green-400
          500: "#7B9E87", // green-500
          600: "#7B9E87", // green-600 - main secondary
          700: "#15803D", // green-700
          800: "#166534", // green-800
          900: "#14532D", // green-900
          DEFAULT: "#7B9E87", // green-600
        },

        // Accent Colors - Warm golden yellow for positive reinforcement
        accent: {
          50: "#FEFCE8", // yellow-50
          100: "#FEF3C7", // yellow-100
          200: "#FDE68A", // yellow-200
          300: "#FCD34D", // yellow-300
          400: "#E8B86D", // yellow-400 - main accent
          500: "#EAB308", // yellow-500
          600: "#CA8A04", // yellow-600
          700: "#A16207", // yellow-700
          800: "#854D0E", // yellow-800
          900: "#713F12", // yellow-900
          DEFAULT: "#E8B86D", // yellow-400
        },

        // Background Colors
        background: "#FAFBFC", // slate-50 - Near-white with cool undertones
        surface: "#F5F7F9", // slate-100 - Elevated surface with blue-gray tint

        // Text Colors
        text: {
          primary: "#2D3748", // gray-800 - Deep charcoal for accessibility
          secondary: "#718096", // gray-500 - Medium gray for hierarchy
        },

        // Status Colors
        success: "#48BB78", // green-500 - Encouraging green for positive feedback
        warning: "#ED8936", // orange-500 - Gentle orange for non-critical alerts
        error: "#E53E3E", // red-500 - Clear red for critical alerts

        // Border Colors
        border: {
          DEFAULT: "#E2E8F0", // slate-200 - Subtle borders
          focus: "#4A90A4", // primary color for focus states
        },
      },

      fontFamily: {
        // Headings - Modern geometric sans-serif for professional warmth
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        
        // Body - Humanist sans-serif for extended reading comfort
        body: ['Source Sans Pro', 'sans-serif'],
        source: ['Source Sans Pro', 'sans-serif'],
        
        // Captions - Rounded sans-serif for gentle approachability
        caption: ['Nunito Sans', 'sans-serif'],
        nunito: ['Nunito Sans', 'sans-serif'],
        
        // Data - Clean monospace for technical information
        mono: ['JetBrains Mono', 'monospace'],
        jetbrains: ['JetBrains Mono', 'monospace'],
      },

      fontSize: {
        'caption': ['0.875rem', { lineHeight: '1.25rem' }],
        'mono': ['0.875rem', { lineHeight: '1.25rem' }],
      },

      boxShadow: {
        'soft': '0 1px 3px rgba(0, 0, 0, 0.1), 0 1px 2px rgba(0, 0, 0, 0.06)',
        'floating': '0 4px 20px rgba(0, 0, 0, 0.1)',
        'gentle': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'elevated': '0 10px 25px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.05)',
      },

      borderRadius: {
        'soft': '12px',
        'soft-lg': '16px',
        'soft-xl': '20px',
        'soft-2xl': '24px',
      },

      backdropBlur: {
        'soft': '20px',
      },

      transitionDuration: {
        'fast': '200ms',
        'mood': '800ms',
      },

      transitionTimingFunction: {
        'ease-out-custom': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },

      animation: {
        'gentle-pulse': 'gentle-pulse 3s ease-in-out infinite',
        'soft-float': 'soft-float 4s ease-in-out infinite',
      },

      keyframes: {
        'gentle-pulse': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        },
        'soft-float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' },
        },
      },

      spacing: {
        '18': '4.5rem',
        '88': '22rem',
      },
    },
  },
  plugins: [],
}