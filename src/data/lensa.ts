// Scenes for the Lensa infinite-zoom sample (/work/lensa/).
//
// Each scene is one square photo with one hotspot: the detail the camera
// zooms into. That detail becomes the next scene, and the last scene's
// hotspot leads back to the first, so the loop never ends.
//
// Swapping in real photos:
// 1. Export each photo as a square JPEG, about 1600 x 1600, and put it in
//    public/work/lensa/ (replace 01.jpg ... 06.jpg, or change `src` below).
// 2. Open the photo in any image viewer that shows pixel coordinates and find
//    the detail that should lead to the next photo.
// 3. Set `hotspot` as percentages of the photo: x and y are the top-left
//    corner, w and h the size. Keep w equal to h (the next photo is square,
//    so a square hotspot hands over without a jump). Frame it the way the
//    next photo is framed: the zoom ends exactly on this square.
// 4. Update `alt`, `caption`, `label` (what the hotspot button says to screen
//    readers) and `stamp` (the orange date in the corner).
//
// The page adds the digicam look (grain, flash, faded colour) in CSS, so the
// files themselves can be clean.

export type Hotspot = { x: number; y: number; w: number; h: number };

export type Scene = {
  src: string;
  alt: string;
  caption: string;
  label: string;
  stamp: string;
  hotspot: Hotspot;
};

export const scenes: Scene[] = [
  {
    src: '/work/lensa/01.jpg',
    alt: 'A girl smiling at the camera in the afternoon light, Mount Batur far behind her.',
    caption: 'Ayu, Kintamani. She asked for one more.',
    label: 'Zoom into the volcano behind her',
    stamp: "'04 12 14",
    hotspot: { x: 8, y: 9, w: 24, h: 24 },
  },
  {
    src: '/work/lensa/02.jpg',
    alt: 'Mount Batur under a hazy sky, with a temple on its lower slope.',
    caption: 'Batur, still smoking a little.',
    label: 'Zoom into the temple on the slope',
    stamp: "'04 12 14",
    hotspot: { x: 58, y: 54, w: 20, h: 20 },
  },
  {
    src: '/work/lensa/03.jpg',
    alt: 'A stone temple gate with carved walls and a monkey sitting on top of the wall.',
    caption: 'The gate nobody told us about.',
    label: 'Zoom into the monkey on the wall',
    stamp: "'04 12 15",
    hotspot: { x: 30, y: 30, w: 18, h: 18 },
  },
  {
    src: '/work/lensa/04.jpg',
    alt: 'A long-tailed monkey holding a small silver digital camera.',
    caption: 'He took it. He kept it.',
    label: 'Zoom into the camera in its hands',
    stamp: "'04 12 15",
    hotspot: { x: 50, y: 56, w: 18, h: 18 },
  },
  {
    src: '/work/lensa/05.jpg',
    alt: 'Close-up of the back of a silver digital camera with its screen lit.',
    caption: 'Still on. Battery: one bar.',
    label: 'Zoom into the camera screen',
    stamp: "'04 12 15",
    hotspot: { x: 24, y: 20, w: 40, h: 40 },
  },
  {
    src: '/work/lensa/06.jpg',
    alt: 'The camera screen showing the last photo taken: the girl in front of the volcano.',
    caption: 'Last photo on the card.',
    label: 'Zoom into the photo on the screen',
    stamp: "'04 12 15",
    hotspot: { x: 20, y: 18, w: 60, h: 60 },
  },
];
