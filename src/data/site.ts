const genres = ['J-Pop', 'C-Pop', 'EDM'] as const;

export const artist = {
  name: 'Mizuki Seika',
  theme: 'The Starry Night',
  roles: 'Independent Idol · Singer-Songwriter · Music Producer',
  birthplace: 'Guangzhou',
  base: 'New York City',
  genres,
  genreList: new Intl.ListFormat('en-US').format(genres),
  idolDebut: '2024-10-19',
  soloDebut: '2025-07-09',
  bookingEmail: 'mizuki.seika0318@gmail.com',
  stats: { recordings: 7, followers: '60K+' },
  links: {
    listen: [
      { label: 'Spotify', url: 'https://open.spotify.com/artist/1HEckzvLoXU4D5X9JDAMUg' },
      { label: 'Apple Music', url: 'https://music.apple.com/us/artist/mizuki-seika/6805666465' },
      { label: 'YouTube Music', url: 'https://music.youtube.com/channel/UCgRlfzYV46NRsLnBSEShooQ' },
      { label: 'Amazon Music', url: 'https://music.amazon.com/es-co/artists/B0F9TFYL3K' },
      { label: 'NetEase Music', url: 'https://music.163.com/#/artist?id=97057588' },
      { label: 'QQ Music', url: 'https://i2.y.qq.com/n3/other/pages/details/singer.html?singermid=004QrbCx0jYGMr' },
      { label: 'Audiomack', url: 'https://audiomack.com/mizukiseika0318' }
    ],
    follow: [
      { label: 'Instagram', url: 'https://www.instagram.com/mizukiseika0318' },
      { label: 'TikTok', url: 'https://www.tiktok.com/@mizukiseika0318' },
      { label: 'Weibo', url: 'https://weibo.com/u/7953307418' },
    ],
    watch: [
      { label: 'YouTube', url: 'https://www.youtube.com/@MizukiSeika0318' },
      { label: 'Bilibili', url: 'https://space.bilibili.com/95804318' },
    ],
    professional: [
      { label: 'GitHub', url: 'https://github.com/GxLenesky' },
      { label: 'LinkedIn', url: 'https://www.linkedin.com/in/mizukiseika0318/' },
    ],
  },
} as const;
