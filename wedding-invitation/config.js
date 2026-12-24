/* ==========================================================
   EDIT THIS FILE to change names, dates, venue, photos.
   Keep the quotes and commas exactly as they are.
   ========================================================= */
window.INVITE = {
  groom: 'Sourav Kanade',
  bride: 'Shreya More',
  groomParents: '',   // e.g. 'Son of Mr. Rajesh & Mrs. Sunita Kanade'  (leave '' to hide)
  brideParents: '',   // e.g. 'Daughter of Mr. Anil & Mrs. Meena More'  (leave '' to hide)
  invite: 'Request the honour of your gracious presence at the royal union of their hearts.',

  // Used by the countdown and "Add to calendar". Format: YYYY-MM-DDTHH:MM:SS+05:30 (India time)
  weddingStart: '2027-03-27T11:25:00+05:30',
  calendarEnd:  '2027-03-27T22:30:00+05:30',

  // Text on the "Save the Date" scroll
  scroll: { line: 'Together in royal union', day: 'Saturday', date: '27', month: 'March 2027', note: 'Pheras at 11:25 AM' },

  venue: {
    name: 'Hotel Pride Elite',
    address: 'Jalna Rd, beside Aurangabad airport, Shri Krishna Colony, Chilkalthana, Chhatrapati Sambhajinagar, Maharashtra 431007',
    mapsUrl: 'https://maps.app.goo.gl/Qs5mQ3LYMnqcB38o6',
    // Words drawn on the little illustrated map
    line1: 'Hotel', line2: 'Pride Elite', mapRoad: 'Jalna Road', mapLandmark: 'Aurangabad airport'
  },

  // icon can be: bowl, leaf, note, fire, star
  // scene = the illustrated picture on each card (replace the file, or point to your own)
  // swatch = the dress-code colour (any CSS colour or gradient)
  functions: [
    { name: 'Haldi',           day: 'Friday, 26 March 2027',   time: '3:20 PM',  place: 'Ground Floor', dress: 'Royal Marigold',  swatch: '#f4c21b', scene: 'assets/scenes/haldi.jpg',     icon: 'bowl' },
    { name: 'Mehendi',         day: 'Friday, 26 March 2027',   time: '4:10 PM',  place: 'Ground Floor', dress: 'Emerald & Sage',  swatch: '#2f8a4a', scene: 'assets/scenes/mehendi.jpg',   icon: 'leaf' },
    { name: 'Sangeet',         day: 'Friday, 26 March 2027',   time: '7:30 PM',  place: 'Ground Floor', dress: 'Indo-Western',    swatch: 'linear-gradient(135deg,#7b3fa0 50%,#e86a9a 50%)', scene: 'assets/scenes/sangeet.jpg', icon: 'note' },
    { name: 'Baraat & Pheras', day: 'Saturday, 27 March 2027', time: '11:25 AM', place: 'Lawns',        dress: 'Crimson & Gold',  swatch: 'linear-gradient(135deg,#b3132b 50%,#d4a536 50%)', scene: 'assets/scenes/pheras.jpg',  icon: 'fire' },
    { name: 'Reception',       day: 'Saturday, 27 March 2027', time: '6:00 PM',  place: 'Lawns',        dress: 'Midnight Tuxedo', swatch: '#17275c', scene: 'assets/scenes/reception.jpg', icon: 'star' }
  ],

  reception: { date: 'Saturday, 27 March 2027', time: '6:00 PM', place: 'The Lawns, Hotel Pride Elite', dress: 'Midnight Tuxedo' },

  // Photos for "Our Story". Add or remove lines freely (2 to 8 photos works best).
  photos: [
    { src: 'assets/photos/s1.jpg', caption: 'Side by side' },
    { src: 'assets/photos/s2.jpg', caption: 'Around one table, with family' },
    { src: 'assets/photos/s3.jpg', caption: 'Little moments' },
    { src: 'assets/photos/s4.jpg', caption: 'Our favourite people' }
  ],

  families: 'With warm blessings & love, the Kanade & More families',
  initials: 'S & S',
  monogramDate: '27 · 03 · 2027'
};