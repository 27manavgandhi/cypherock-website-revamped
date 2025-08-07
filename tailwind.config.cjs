/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    screens: {
      xs: '425px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px'
    },
    extend: {
      colors: {
        cyNeutral: {
          DEFAULT: '#A5A6A8',
          0: '#A5A6A8',
          10: '#959597',
          20: '#848586',
          30: '#737476',
          40: '#636465',
          50: '#535354',
          60: '#424243'
        },
        cyNeutralLight: {
          60: '#DBDBDC',
          50: '#D2D3D4',
          40: '#C9CACB',
          30: '#COCIC2',
          20: '#B7B8B9',
          10: '#AEAFB1',
          0: '#A5A6A8'
        },
        cyPrimaryOrange: {
          DEFAULT: '#ED7400',
          0: '#ED7400',
          10: '#D56800',
          20: '#BE5DOO',
          30: '#A65100',
          40: '#8E4600',
          50: '#773A00',
          60: '#552E00'
        },
        cyPrimaryOrangeLight: {
          60: '#F8C799',
          50: '#F6BA80',
          40: '#F4AC66',
          30: '#F29E4D',
          20: '#F19033',
          10: '#EF821A',
          0: '#ED7400'
        },
        cyPrimaryYellow: {
          DEFAULT: '#E19625',
          0: '#E19625',
          10: '#CB8721',
          20: '#B4781E',
          30: '#95691A',
          40: '#875A16',
          50: '#714B13',
          60: '#5A3COF'
        },
        cyPrimaryYellowLight: {
          60: '#F3D5A8',
          50: '#FOCB92',
          40: '#EDCO7C',
          30: '#EAB666',
          20: '#E7AB51',
          10: '#E4A13B',
          0: '#E19625'
        },
        cySecondary: {
          DEFAULT: '#80F3C3',
          0: '#80F3C3',
          10: '#73DBBO',
          20: '#660290',
          30: '#5AAA89',
          40: '#4D9275',
          50: '#407A62',
          60: '#33614E'
        },
        cySecondaryLight: {
          60: '#D9FBED',
          50: '#CCFAE7',
          40: '#COF9E1',
          30: '#B3F8DB',
          20: '#A6F7D5',
          10: '#8DE4C9',
          0: '#80F3C3'
        },
        cyTertiary: {
          DEFAULT: '#A87FFD',
          0: '#A87FFD',
          10: '#97724',
          20: '#8666CA',
          30: '#7659B1',
          40: '#654C98',
          50: '#54407F',
          60: '#433365'
        },
        cyTertiaryLight: {
          60: '#DCCCFE',
          50: '#D4BFFE',
          40: '#CBB2FE',
          30: '#C2A5FE',
          20: '#B999FD',
          10: '#B18CFD',
          0: '#A87FFD'
        },
        cySuccess: {
          DEFAULT: '#01C036',
          0: '#01C036',
          10: '#2BD95C',
          20: '#5FE083',
          30: '#5DDD81'
        },
        cyWarning: {
          DEFAULT: '#E0A100',
          0: '#E0A100',
          10: '#FFC121',
          20: '#FFCB46',
          30: '#FFD66C'
        },
        cyDanger: {
          DEFAULT: '#CE1D04',
          0: '#CE1D04',
          10: '#FA1EOO',
          20: '#F26350',
          30: '#FF9385'
        },
        cyText: {
          DEFAULT: '#000000',
          0: '#313232',
          10: '#212122',
          20: '#101111',
          30: '#000000'
        },
        cyTextLight: {
          DEFAULT: '#FFFFFF',
          0: '#E4E4E5',
          10: '#EDEDEE',
          20: '#F6F6F6',
          30: '#FFFFFF'
        },
        cyTextPara: {
          DEFAULT: '#8B8682',
        },
        cyBackground: {
          dark: '#000',
          dark2: '#181611',
          light: '#fff'
        }
      }
    }
  },
  plugins: []
};
