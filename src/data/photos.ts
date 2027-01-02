export interface Photo {
  /** Path under /public, e.g. /images/photos/1.jpg */
  src: string;
  place: string;
  /** YYYY-MM the photo was taken, or uploaded if that is unknown. */
  date: string;
  caption: string;
}

// Shown in this order, so add new photos at the top.
// Run `npm run images` after adding files, to compress them and strip GPS data.
export const PHOTOS: Photo[] = [
  { src: '/images/philadelphia/rocky.jpg', place: 'Philadelphia', date: '2027-01', caption: 'Rocky' },
  { src: '/images/washington-dc/capitol.jpg', place: 'Washington, DC', date: '2026-12', caption: '国会大厦' },
  { src: '/images/washington-dc/capitol-rotunda.jpg', place: 'Washington, DC', date: '2026-12', caption: 'Rotunda' },
  { src: '/images/baltimore/aquarium-jellyfish.jpg', place: 'Baltimore', date: '2026-12', caption: '水母' },
  { src: '/images/first-impressions-of-seattle/11.jpg', place: 'Bellevue', date: '2026-12', caption: '雪中的 Bellevue Square' },
  { src: '/images/first-impressions-of-seattle/10.jpg', place: 'Bellevue', date: '2026-12', caption: '阴天 Meydenbauer Bay 上的鸟' },
  { src: '/images/first-impressions-of-seattle/9.jpg', place: 'North Bend', date: '2026-12', caption: '徒步路上的瀑布' },
  { src: '/images/first-impressions-of-seattle/8.jpg', place: 'Seattle', date: '2026-11', caption: '黄昏时的 520 大桥' },
  { src: '/images/first-impressions-of-seattle/7.jpg', place: 'Seattle', date: '2026-11', caption: '渡轮上回望西雅图天际线' },
  { src: '/images/first-impressions-of-seattle/6.jpg', place: 'Seattle', date: '2026-10', caption: '傍晚的华盛顿湖' },
  { src: '/images/first-impressions-of-seattle/5.jpg', place: 'Seattle', date: '2026-10', caption: '晚霞里的雷尼尔山' },
  { src: '/images/first-impressions-of-seattle/4.jpg', place: 'Seattle', date: '2026-10', caption: '华盛顿湖' },
  { src: '/images/first-impressions-of-seattle/3.jpg', place: 'Seattle', date: '2026-09', caption: '太空针塔' },
  { src: '/images/first-impressions-of-seattle/2.jpg', place: 'Seattle', date: '2026-09', caption: 'UW 的喷泉和远处的雪山' },
  { src: '/images/first-impressions-of-seattle/1.jpg', place: 'Seattle', date: '2026-09', caption: 'Welcome to Seattle' },
  { src: '/images/shanghai/century-park.jpg', place: 'Shanghai', date: '2026-06', caption: '世纪公园湖景' },
  { src: '/images/shanghai/huangpu-night.jpg', place: 'Shanghai', date: '2026-06', caption: '黄浦江夜景' },
];
