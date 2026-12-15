module.exports = {

  mode: 'jit',
  content: [
    './index.html',
    './_imports/*.html',
    './{pl,en,fr,ua,o-nas,aktualnosci,ip}/*.html',
  ],
  darkMode: 'media', // or 'media' or 'class'
  theme: {
    extend: {
      colors: {
        '4sektor': '#1e212b',
        'greenish': '#00cc33',
        'grayish': '#626c78',
        'box':'#626c78',
      },
      fontFamily:{
        lato: ['Lato', 'sans-serif']
      }
    }
  },
  variants: {
    extend: {}
  },
 
 
};
