// Featured photographs come first. Other web copies appear automatically.
const descriptions: Record<string, string> = {
  'stage-3.webp': 'A white skirt fans out as Mizuki sings under pink stage lights.',
  'stage-1.webp': 'Mizuki Seika in gold against a blue, star-filled stage.',
  'stage-8.webp': 'A close-up at the microphone in amber light.',
  'portrait-3.webp': 'Studio portrait in silver, one eye framed by her fingers.',
  'stage-7.webp': 'A heart made with both hands under violet and blue spotlights.',
  'stage-9.webp': 'Mizuki playing an acoustic guitar under violet light.',
  'stage-11.webp': 'Mizuki smiling in a blue plaid skirt beneath a dark sky.',
  'portrait-4.webp': 'Mizuki holding a golden star among crescent moons.',
  'stage-12.webp': 'Mizuki takes a bow beside a luminous crescent moon.',
  'stage-5.webp': 'Mizuki singing into a gold microphone in a yellow dress.',
  'stage-2.webp': 'Mizuki reaches out to the audience through beams of warm light.',
  'stage-4.webp': 'A dance pose with one arm raised on a red and gold stage.',
};

const files = import.meta.glob<ImageMetadata>('../assets/gallery/*.{webp,avif,jpg,jpeg,png}', {
  eager: true, import: 'default',
});
const priority = new Map(Object.keys(descriptions).map((file, i) => [file, i]));
const rank = (file: string) => priority.get(file) ?? priority.size;
export const gallery = Object.entries(files)
  .map(([path, image]) => ({ file: path.split('/').pop()!, image }))
  .sort((a, b) => rank(a.file) - rank(b.file) || a.file.localeCompare(b.file, 'en', { numeric: true }))
  .map(({ file, image }, i) => ({
    image,
    alt: descriptions[file] ?? `Mizuki Seika, gallery photograph ${i + 1}`,
  }));

// Measure in hundredths of the wall width. Each photo goes in the shortest
// column, so appending a file never moves a preceding photograph.
export function layout(mobile: boolean) {
  const widths = mobile ? [48, 48] : [28.5, 37, 28.5];
  const gap = mobile ? 4 : 3;
  const bottoms = mobile ? [0, 10] : [7, 0, 7];
  const slots = gallery.map(({ image }) => {
    const column = bottoms.indexOf(Math.min(...bottoms));
    const top = bottoms[column];
    const width = widths[column];
    const left = widths.slice(0, column).reduce((sum, w) => sum + w + gap, 0);
    bottoms[column] += width * image.height / image.width + gap;
    return { top, left, width };
  });
  return { slots, height: Math.max(...bottoms) - gap };
}
