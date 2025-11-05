/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  darkMode: 'media',
  theme: {
    extend: {
      colors: {
        primary: '#0F766E',
        secondary: '#92400E',
        accent: '#D2B48C',
      },
    },
  },
  plugins: [require('daisyui')],
  daisyui: {
    themes: [
      {
        reddeer: {
          'primary': '#0F766E',
          'primary-focus': '#115E59',
          'primary-content': '#FFFFFF',
          
          'secondary': '#92400E',
          'secondary-focus': '#78350F',
          'secondary-content': '#FFFFFF',
          
          'accent': '#D2B48C',
          'accent-focus': '#C19A6B',
          'accent-content': '#1F2937',
          
          'neutral': '#374151',
          'neutral-focus': '#1F2937',
          'neutral-content': '#F9FAFB',
          
          'base-100': '#FFFFFF',
          'base-200': '#F9FAFB',
          'base-300': '#E5E7EB',
          'base-content': '#1F2937',
          
          'info': '#3B82F6',
          'success': '#10B981',
          'warning': '#F59E0B',
          'error': '#EF4444',
        },
        reddeer_dark: {
          'primary': '#FBBF24',
          'primary-focus': '#FCD34D',
          'primary-content': '#0F172A',
          
          'secondary': '#F59E0B',
          'secondary-focus': '#FBBF24',
          'secondary-content': '#0F172A',
          
          'accent': '#FDE68A',
          'accent-focus': '#FEF3C7',
          'accent-content': '#0F172A',
          
          'neutral': '#1F2937',
          'neutral-focus': '#374151',
          'neutral-content': '#F9FAFB',
          
          'base-100': '#0F172A',
          'base-200': '#1E293B',
          'base-300': '#334155',
          'base-content': '#F1F5F9',
          
          'info': '#60A5FA',
          'success': '#34D399',
          'warning': '#FBBF24',
          'error': '#F87171',
        },
      },
      'reddeer',
      'reddeer_dark',
    ],
  },
}
