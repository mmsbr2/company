// Stock photos for the "What we build" tiles, hotlinked from Unsplash
// (Unsplash License: free to use, no permission needed). Swap for your own
// client photos once you have them.
export const unsplash = (id: string, w: number, ratio = 0.92) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&h=${Math.round(w * ratio)}&fit=crop&auto=format&q=70`;

/** src + srcset for an Unsplash photo cropped to a fixed aspect ratio (height / width). */
export const img = (id: string, ratio: number, widths = [640, 960, 1440]) => ({
  src: unsplash(id, widths[1] ?? widths[0], ratio),
  srcset: widths.map((w) => `${unsplash(id, w, ratio)} ${w}w`).join(', '),
});

const photo = (id: string, page: string, credit: string) => ({
  src: unsplash(id, 640),
  srcset: [480, 640, 960].map((w) => `${unsplash(id, w)} ${w}w`).join(', '),
  page,
  credit,
});

export const photos = {
  villa: photo('1668854085665-0eed599e8078', 'https://unsplash.com/photos/ZkcfXySL_18', 'Polina Kuzovkova'),
  cafe: photo('1555396273-367ea4eb4db5', 'https://unsplash.com/photos/nmpW_WwwVSc', 'Shawn (@shawnanggg)'),
  surf: photo('1654137065504-0e5d25238fa5', 'https://unsplash.com/photos/gR_2VYamJ34', 'Daniele Salutari'),
  yoga: photo('1600618528240-fb9fc964b853', 'https://unsplash.com/photos/xce530fBHrk', 'Jared Rice'),
};

export type PhotoKey = keyof typeof photos;
