// A narrow petal rolled up at the sides like a quill.
import { roundOutline } from './math.js?v=1.0.30';

export default {
  id: 'quill', name: 'Dahlia quill', kind: 'leaf',
  cup: 1.2,
  outline: (t, sharpness) => roundOutline(t, sharpness),
  section: (u, T, rise, crest) => { const h = crest - rise * (1 - u * u); return [h, h + T]; },
  controls: { ridgeCup: 'Roll' },
};
