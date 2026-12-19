/** ikram – Tailwind theme extension */
module.exports = {
  theme: {
    extend: {
      colors: {
        plum: {"50":"#FBF3F6","100":"#F5E4EA","200":"#E9C6D2","300":"#D49CB0","400":"#B56A86","500":"#8E3F5D","600":"#722A47","700":"#571D35","800":"#43162A","900":"#2A0E1A","DEFAULT":"#571D35"},
        gold: {"50":"#FDF6EE","100":"#FAE9D4","200":"#F3D0A8","300":"#EBB57B","400":"#DC9851","500":"#C47F3A","600":"#A3652B","700":"#7F4E22","800":"#5C3919","DEFAULT":"#DC9851"},
        cream: '#FFF9ED',
        ink: '#2A0E1A',
      },
      fontFamily: {
        ui: ['"Readex Pro"', 'Tajawal', 'system-ui', 'sans-serif'],
        display: ['Montserrat', '"Readex Pro"', 'system-ui', 'sans-serif'],
      },
      borderRadius: { sm: '8px', md: '12px', lg: '16px', xl: '24px' },
    },
  },
};
