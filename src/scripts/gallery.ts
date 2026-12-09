// Client side of /gallery/: filter, masonry layout, timeline rail,
// map view and the PhotoSwipe lightbox. The server renders every tile once;
// this script only regroups them.

type Photo = {
  slug: string;
  title: string;
  description: string | null;
  alt: string;
  categories: string[];
  date: string | null;
  dateLabel: string | null;
  month: string | null;
  lat: number | null;
  lon: number | null;
  approximate: boolean;
  locationName: string | null;
  camera: string | null;
  lens: string | null;
  settings: string | null;
  thumb: string;
  full: string;
  fullWidth: number;
  fullHeight: number;
  width: number;
  height: number;
};

type GalleryData = { categories: { key: string; name: string }[]; openSlug: string | null; siteTitle: string; photos: Photo[] };
type View = 'grid' | 'map';
// Two grid layouts are kept so they can be compared:
//  - 'masonry' (default): balanced columns, no month markers.
//  - 'rows' (?layout=rows): justified rows in date order with a thin black
//    month marker tile in front of each month's first photo.
type Layout = 'masonry' | 'rows';
type State = { category: string; view: View; layout: Layout };

const BASE = '/gallery/';
// Wide screens remember whether the info panel is hidden. Phones always start
// with the one-line caption bar, so their choice is never stored.
const INFO_KEY = 'gallery-info-hidden';
const HINT_KEY = 'gallery-swipe-hinted';
// Height kept free for the phone caption bar (see .gallery-info in Gallery.astro).
const CAPTION_H = 64;
const CHEVRON = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><path d="M6 15l6-6 6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

// ---------- helpers ----------

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className?: string, text?: string | null): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function monthLabel(month: string, style: 'long' | 'short'): string {
  const [y, m] = month.split('-').map(Number);
  const name = new Date(Date.UTC(y, m - 1, 1)).toLocaleString('en-CA', { month: style, timeZone: 'UTC' });
  return style === 'long' ? `${name} ${y}` : name;
}

function readState(): State {
  const q = new URLSearchParams(location.search);
  return {
    category: q.get('category') ?? '',
    view: q.get('view') === 'map' ? 'map' : 'grid',
    layout: q.get('layout') === 'rows' ? 'rows' : 'masonry'
  };
}

function queryString(state: State): string {
  const q = new URLSearchParams();
  if (state.category) q.set('category', state.category);
  if (state.view !== 'grid') q.set('view', state.view);
  if (state.layout !== 'masonry') q.set('layout', state.layout);
  const s = q.toString();
  return s ? `?${s}` : '';
}

let leafletPromise: Promise<typeof import('leaflet')> | undefined;
function loadLeaflet() {
  leafletPromise ??= Promise.all([import('leaflet'), import('leaflet/dist/leaflet.css')]).then(([mod]) => ((mod as { default?: typeof import('leaflet') }).default ?? mod) as typeof import('leaflet'));
  return leafletPromise;
}

const TILES = 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png';
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors';

// ---------- main ----------

export function initGallery(): void {
  const root = document.querySelector<HTMLElement>('[data-gallery]');
  const dataNode = document.getElementById('gallery-data');
  if (!root || !dataNode) return;
  const data = JSON.parse(dataNode.textContent ?? '{}') as GalleryData;
  const photos = data.photos;
  const bySlug = new Map(photos.map((p) => [p.slug, p]));

  const tiles = new Map<string, HTMLAnchorElement>();
  root.querySelectorAll<HTMLAnchorElement>('[data-slug]').forEach((a) => tiles.set(a.dataset.slug!, a));

  const groupsEl = root.querySelector<HTMLElement>('[data-groups]')!;
  const rail = root.querySelector<HTMLElement>('[data-rail]')!;
  const jump = root.querySelector<HTMLSelectElement>('[data-jump]')!;
  const body = root.querySelector<HTMLElement>('[data-grid-view]')!;
  const mapView = root.querySelector<HTMLElement>('[data-map-view]')!;
  const mapEl = root.querySelector<HTMLElement>('[data-map]')!;
  const mapNote = root.querySelector<HTMLElement>('[data-map-note]')!;
  const chipRow = root.querySelector<HTMLElement>('[data-chips]')!;
  const chips = [...root.querySelectorAll<HTMLButtonElement>('[data-category]')];
  const moreButton = root.querySelector<HTMLButtonElement>('[data-more]')!;
  const iconTemplate = root.querySelector<HTMLTemplateElement>('[data-icons]')!;
  const categoryNames = new Map(data.categories.map((c) => [c.key, c.name]));
  const tabs = [...root.querySelectorAll<HTMLButtonElement>('[data-view]')];

  // A copy of an icon rendered on the server: a category's from its chip, or
  // one of the extras in the <template data-icons>.
  function categoryIcon(key: string): Node | null {
    return chipRow.querySelector(`[data-category="${key}"] svg`)?.cloneNode(true) ?? null;
  }
  function extraIcon(name: string): Node | null {
    return iconTemplate.content.querySelector(`[data-icon="${name}"]`)?.cloneNode(true) ?? null;
  }

  // ---------- category row ----------

  // Categories stay on one row. Whatever doesn't fit is hidden behind the …
  // button, which expands the row to show them all. The selected category
  // always stays visible.
  let chipsExpanded = false;
  function fitChips(): void {
    chips.forEach((c) => (c.hidden = false));
    moreButton.hidden = true;
    // Compare with the first chip each time: the row moves as it shrinks.
    const overflowing = () => [...chips, moreButton].some((c) => !c.hidden && c.offsetTop > chips[0].offsetTop);
    if (!overflowing()) {
      chipsExpanded = false;
      moreButton.setAttribute('aria-expanded', 'false');
      return;
    }
    moreButton.hidden = false;
    moreButton.setAttribute('aria-expanded', String(chipsExpanded));
    const label = chipsExpanded ? 'Show fewer categories' : 'Show all categories';
    moreButton.setAttribute('aria-label', label);
    moreButton.title = label;
    if (chipsExpanded) return;
    // Hide from the end ("All" and the selected chip stay) until it all fits.
    for (let i = chips.length - 1; i > 0 && overflowing(); i--) {
      if (chips[i].getAttribute('aria-pressed') !== 'true') chips[i].hidden = true;
    }
  }
  moreButton.addEventListener('click', () => {
    chipsExpanded = !chipsExpanded;
    fitChips();
  });
  let chipWidth = 0;
  new ResizeObserver(() => {
    if (chipRow.clientWidth === chipWidth) return;
    chipWidth = chipRow.clientWidth;
    fitChips();
  }).observe(chipRow);
  document.fonts?.ready.then(fitChips);

  // On a photo's own page the server-rendered photo is shown full screen at
  // once (the inline script in Gallery.astro); it goes when the lightbox has
  // faded in over it.
  const feature = root.querySelector('[data-feature]');
  function dropFeature(): void {
    feature?.remove();
    document.documentElement.classList.remove('gallery-opening');
  }
  if (!data.openSlug) dropFeature();

  let state = readState();
  if (state.category && !photos.some((p) => p.categories.includes(state.category))) state.category = '';
  const pageTitle = `Gallery | ${data.siteTitle}`;

  // Photos arrive newest first (see getGalleryPhotos); only the category filters them.
  function currentList(): Photo[] {
    return photos.filter((p) => !state.category || p.categories.includes(state.category));
  }

  function monthId(photo: Photo): string {
    return photo.month ? `m-${photo.month}` : 'm-undated';
  }

  function monthName(photo: Photo): string {
    return photo.month ? monthLabel(photo.month, 'long') : 'Undated';
  }

  function columnsFor(width: number): number {
    if (width >= 1000) return 4;
    if (width >= 680) return 3;
    if (width >= 400) return 2;
    return 1;
  }

  // 'masonry': place tiles into the shortest column, in order, using known
  // aspect ratios.
  function layoutMasonry(grid: HTMLElement, list: Photo[]): void {
    const count = columnsFor(groupsEl.clientWidth || root!.clientWidth);
    const columns = Array.from({ length: count }, () => el('div', 'gallery__column'));
    const heights = new Array(count).fill(0);
    for (const photo of list) {
      const i = heights.indexOf(Math.min(...heights));
      columns[i].append(tiles.get(photo.slug)!);
      heights[i] += photo.height / photo.width;
    }
    grid.classList.add('is-masonry');
    grid.dataset.columns = String(count);
    grid.replaceChildren(...columns);
  }

  // 'rows': tiles in reading order; a month marker tile wraps together with
  // each month's first photo.
  function layoutRows(grid: HTMLElement, list: Photo[], starts: Set<string>): void {
    grid.classList.add('is-rows');
    for (const p of list) {
      const tile = tiles.get(p.slug)!;
      if (!starts.has(p.slug)) {
        grid.append(tile);
        continue;
      }
      const id = tile.id;
      tile.removeAttribute('id');
      const marker = el('div', 'gallery__marker');
      marker.id = id;
      marker.setAttribute('role', 'separator');
      marker.setAttribute('aria-label', monthName(p));
      marker.append(el('span', undefined, monthName(p)));
      const pair = el('div', 'gallery__pair');
      pair.style.setProperty('--r', (p.width / p.height).toFixed(4));
      pair.append(marker, tile);
      grid.append(pair);
    }
  }

  function renderGrid(list: Photo[]): void {

    // The first photo of each month is the timeline's anchor.
    type Start = { id: string; month: string | null };
    const starts: Start[] = [];
    const startSlugs = new Set<string>();
    for (const tile of tiles.values()) tile.removeAttribute('id');
    for (const p of list) {
      const id = monthId(p);
      if (starts.some((x) => x.id === id)) continue;
      starts.push({ id, month: p.month });
      startSlugs.add(p.slug);
      tiles.get(p.slug)!.id = id;
    }

    if (list.length === 0) {
      groupsEl.replaceChildren(el('p', 'gallery__empty', 'No photos in this category yet.'));
    } else {
      const grid = el('div', 'gallery__grid');
      if (state.layout === 'rows') layoutRows(grid, list, startSlugs);
      else layoutMasonry(grid, list);
      groupsEl.replaceChildren(grid);
    }

    // Timeline rail and the phone jump menu.
    const years = new Map<string, Start[]>();
    for (const start of starts) {
      const year = start.month ? start.month.slice(0, 4) : 'Undated';
      if (!years.has(year)) years.set(year, []);
      years.get(year)!.push(start);
    }
    const ol = el('ol');
    for (const [year, ss] of years) {
      const li = el('li');
      const yearLink = el('a', 'gallery__rail-year', year);
      yearLink.href = `#${ss[0].id}`;
      li.append(yearLink);
      const months = ss.filter((x) => x.month);
      if (months.length) {
        const inner = el('ol');
        for (const m of months) {
          const a = el('a', 'gallery__rail-month', monthLabel(m.month!, 'short'));
          a.href = `#${m.id}`;
          a.dataset.target = m.id;
          const item = el('li');
          item.append(a);
          inner.append(item);
        }
        li.append(inner);
      }
      ol.append(li);
    }
    rail.replaceChildren(ol);
    jump.replaceChildren(
      ...starts.map((m) => {
        const option = el('option', undefined, m.month ? monthLabel(m.month, 'long') : 'Undated');
        option.value = m.id;
        return option;
      })
    );
    updateCurrentMonth();
  }

  // The current month is the month of the highest tile still in view.
  function updateCurrentMonth(): void {
    let best: { top: number; photo: Photo } | undefined;
    for (const tile of groupsEl.querySelectorAll<HTMLElement>('[data-slug]')) {
      const rect = tile.getBoundingClientRect();
      if (rect.bottom <= 150) continue;
      if (!best || rect.top < best.top - 1) best = { top: rect.top, photo: bySlug.get(tile.dataset.slug!)! };
    }
    if (!best) return;
    const id = monthId(best.photo);
    rail.querySelectorAll('.is-current').forEach((a) => a.classList.remove('is-current'));
    const link = rail.querySelector<HTMLElement>(`[data-target="${id}"]`);
    if (link) {
      link.classList.add('is-current');
      rail.scrollTop = Math.max(0, link.offsetTop - rail.clientHeight / 2);
    }
    if (jump.value !== id) jump.value = id;
  }

  // ---------- map view ----------

  let map: import('leaflet').Map | undefined;
  let clusterLayer: import('leaflet').LayerGroup | undefined;

  async function renderMap(list: Photo[]): Promise<void> {
    const located = list.filter((p) => p.lat !== null && p.lon !== null);
    const missing = list.length - located.length;
    mapNote.textContent = missing ? `${missing} ${missing === 1 ? 'photo has' : 'photos have'} no location shown.` : '';

    const L = await loadLeaflet();
    // Cluster icons are styled in Gallery.astro, so the package's default CSS isn't needed.
    const { MarkerClusterGroup } = await import('leaflet.markercluster');
    if (!map) {
      map = L.map(mapEl, { scrollWheelZoom: true, worldCopyJump: true });
      L.tileLayer(TILES, { attribution: ATTRIBUTION, maxZoom: 18 }).addTo(map);
    }
    map.invalidateSize();

    clusterLayer?.remove();
    const group = new MarkerClusterGroup({
      showCoverageOnHover: false,
      maxClusterRadius: 50,
      iconCreateFunction: (cluster: { getChildCount(): number }) =>
        L.divIcon({ html: `<span>${cluster.getChildCount()}</span>`, className: 'gallery-cluster', iconSize: [40, 40] })
    }) as unknown as import('leaflet').LayerGroup;
    for (const p of located) {
      const icon = L.divIcon({ html: `<span style="background-image:url('${p.thumb}')"></span>`, className: 'gallery-pin', iconSize: [46, 46], iconAnchor: [23, 23] });
      const marker = L.marker([p.lat!, p.lon!], { icon, title: p.title, alt: p.title, keyboard: true });
      marker.on('click', () => openLightbox(located, p.slug));
      group.addLayer(marker);
    }
    group.addTo(map);
    clusterLayer = group;
    if (located.length) {
      const bounds = L.latLngBounds(located.map((p) => [p.lat!, p.lon!] as [number, number]));
      map.fitBounds(bounds, { padding: [40, 40], maxZoom: 13 });
    } else {
      map.setView([49.25, -123.1], 10);
    }
  }

  // ---------- render ----------

  function render(): void {
    const list = currentList();
    chips.forEach((c) => c.setAttribute('aria-pressed', String((c.dataset.category ?? '') === state.category)));
    fitChips();
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.view === state.view)));
    const isMap = state.view === 'map';
    body.hidden = isMap;
    mapView.hidden = !isMap;
    renderGrid(list);
    if (isMap) void renderMap(list);
  }

  function update(change: Partial<State>): void {
    state = { ...state, ...change };
    history.pushState(null, '', BASE + queryString(state));
    render();
  }

  chips.forEach((c) => c.addEventListener('click', () => update({ category: c.dataset.category ?? '' })));
  tabs.forEach((t) => t.addEventListener('click', () => update({ view: t.dataset.view as View })));
  jump.addEventListener('change', () => document.getElementById(jump.value)?.scrollIntoView({ behavior: 'smooth' }));
  window.addEventListener('popstate', () => {
    state = readState();
    render();
  });

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        updateCurrentMonth();
      });
    },
    { passive: true }
  );

  let resizeTimer: number | undefined;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(() => {
      const grid = groupsEl.querySelector<HTMLElement>('.gallery__grid.is-masonry');
      if (state.view === 'grid' && grid && grid.dataset.columns !== String(columnsFor(groupsEl.clientWidth))) renderGrid(currentList());
    }, 150);
  });

  groupsEl.addEventListener('click', (event) => {
    const mouse = event as MouseEvent;
    if (mouse.button !== 0 || mouse.metaKey || mouse.ctrlKey || mouse.shiftKey || mouse.altKey) return;
    const tile = (event.target as HTMLElement).closest<HTMLAnchorElement>('[data-slug]');
    if (!tile) return;
    event.preventDefault();
    openLightbox(currentList(), tile.dataset.slug!);
  });

  // ---------- lightbox ----------

  async function openLightbox(list: Photo[], slug: string): Promise<void> {
    const [{ default: PhotoSwipe }] = await Promise.all([import('photoswipe'), import('photoswipe/style.css')]);
    const start = Math.max(0, list.findIndex((p) => p.slug === slug));
    const wide = () => window.innerWidth >= 900;
    // Wide screens: a side panel the visitor can hide (remembered).
    let infoHidden = localStorage.getItem(INFO_KEY) === '1';
    // Phones: a one-line caption bar that opens into a details sheet over the photo.
    let sheetOpen = false;

    const pswp = new PhotoSwipe({
      dataSource: list.map((p) => ({ src: p.full, width: p.fullWidth, height: p.fullHeight, alt: p.alt })),
      index: start,
      // Solid on phones, where the page behind would otherwise show through.
      bgOpacity: wide() ? 0.96 : 1,
      showHideAnimationType: 'fade',
      paddingFn: () => {
        if (!wide()) return { top: 12, bottom: CAPTION_H, left: 0, right: 0 };
        return { top: 24, bottom: 24, left: 24, right: infoHidden ? 24 : 384 };
      }
    });

    let infoPanel: HTMLElement | undefined;
    let mapDialog: { dialog: HTMLDialogElement; title: HTMLElement; note: HTMLElement; mapBox: HTMLElement; map?: import('leaflet').Map; layer?: import('leaflet').Layer } | undefined;
    let miniMap: import('leaflet').Map | undefined;
    let miniLayer: import('leaflet').Layer | undefined;

    // A pin for an exact location, a 1 km circle for an approximate one.
    function locationLayer(L: typeof import('leaflet'), photo: Photo): import('leaflet').Layer {
      const at: [number, number] = [photo.lat!, photo.lon!];
      return photo.approximate
        ? L.circle(at, { radius: 1000, color: '#1457e6', weight: 2, fillOpacity: 0.15 })
        : L.circleMarker(at, { radius: 7, color: '#fff', weight: 2, fillColor: '#1457e6', fillOpacity: 1 });
    }

    // The full map dialog. It lives inside the lightbox so PhotoSwipe's focus
    // trap leaves it alone, and keeps its keys and pointer events to itself.
    async function openMapDialog(photo: Photo) {
      if (!mapDialog) {
        const dialog = el('dialog', 'gallery-mapdialog');
        dialog.setAttribute('aria-label', 'Map');
        const bar = el('div', 'gallery-mapdialog__bar');
        const heading = el('div');
        heading.style.flex = '1';
        const title = el('h2');
        const note = el('p');
        heading.append(title, note);
        const close = el('button', 'gallery-mapdialog__close');
        close.type = 'button';
        close.setAttribute('aria-label', 'Close map');
        close.title = 'Close map (Esc)';
        const x = extraIcon('close');
        if (x) close.append(x);
        close.addEventListener('click', () => dialog.close());
        bar.append(heading, close);
        const mapBox = el('div', 'gallery-mapdialog__map');
        dialog.append(bar, mapBox);
        for (const type of ['keydown', 'pointerdown', 'mousedown', 'touchstart', 'wheel', 'click']) {
          dialog.addEventListener(type, (e) => e.stopPropagation());
        }
        // A click on the backdrop (the dialog element itself) closes it.
        dialog.addEventListener('click', (e) => {
          if (e.target === dialog) dialog.close();
        });
        (pswp.element ?? document.body).append(dialog);
        mapDialog = { dialog, title, note, mapBox };
      }
      const d = mapDialog;
      d.title.textContent = photo.title;
      d.note.textContent = [photo.locationName, photo.approximate ? 'Location is approximate.' : null].filter(Boolean).join(' · ');
      d.dialog.showModal();
      const L = await loadLeaflet();
      if (!d.map) {
        d.map = L.map(d.mapBox, { scrollWheelZoom: true });
        L.tileLayer(TILES, { attribution: ATTRIBUTION, maxZoom: 19 }).addTo(d.map);
      }
      d.map.invalidateSize();
      d.layer?.remove();
      d.layer = locationLayer(L, photo).addTo(d.map);
      d.map.setView([photo.lat!, photo.lon!], photo.approximate ? 13 : 16);
    }

    async function showOnMiniMap(container: HTMLElement, photo: Photo) {
      const L = await loadLeaflet();
      // The panel may have been redrawn while Leaflet loaded.
      if (!container.isConnected) return;
      if (miniMap && miniMap.getContainer() !== container) {
        miniMap.remove();
        miniMap = undefined;
      }
      if (!miniMap) {
        // A still preview: clicking it opens the full map dialog.
        miniMap = L.map(container, { zoomControl: false, attributionControl: true, dragging: false, scrollWheelZoom: false, doubleClickZoom: false, boxZoom: false, keyboard: false, touchZoom: false });
        L.tileLayer(TILES, { attribution: ATTRIBUTION, maxZoom: 18 }).addTo(miniMap);
      }
      miniMap.invalidateSize();
      miniLayer?.remove();
      miniLayer = locationLayer(L, photo).addTo(miniMap);
      miniMap.setView([photo.lat!, photo.lon!], photo.approximate ? 11 : 13);
    }

    function renderInfo(panel: HTMLElement, photo: Photo) {
      // The head is the whole caption bar on phones; tapping it opens the sheet.
      const head = el('div', 'gallery-info__head');
      const title = el('h2', 'gallery-info__title', photo.title);
      const more = el('button', 'gallery-info__more');
      more.type = 'button';
      more.innerHTML = CHEVRON;
      head.append(title, more);
      head.addEventListener('click', () => {
        if (!wide()) setSheet(!sheetOpen);
      });
      const parts: HTMLElement[] = [head];
      if (photo.description) parts.push(el('p', 'gallery-info__text', photo.description));
      // The photo's categories; each one closes the lightbox and filters the grid.
      if (photo.categories.length) {
        const cats = el('ul', 'gallery-info__cats');
        cats.setAttribute('aria-label', 'Categories');
        for (const key of photo.categories) {
          const a = el('a');
          a.href = `${BASE}?category=${encodeURIComponent(key)}`;
          const icon = categoryIcon(key);
          if (icon) a.append(icon);
          a.append(categoryNames.get(key) ?? key);
          a.title = `Show all ${categoryNames.get(key) ?? key}`;
          a.addEventListener('click', (e) => {
            e.preventDefault();
            pswp.close();
            chipsExpanded = false;
            update({ category: key, view: 'grid' });
            root!.scrollIntoView({ behavior: 'smooth' });
          });
          const li = el('li');
          li.append(a);
          cats.append(li);
        }
        parts.push(cats);
      }
      const facts = el('dl', 'gallery-info__facts');
      const add = (label: string, value: string | null) => {
        if (!value) return;
        facts.append(el('dt', undefined, label), el('dd', undefined, value));
      };
      add('Taken', photo.dateLabel);
      add('Where', photo.locationName);
      add('Camera', photo.camera);
      add('Lens', photo.lens);
      add('Settings', photo.settings);
      if (facts.childElementCount) parts.push(facts);
      const hasLocation = photo.lat !== null && photo.lon !== null;
      const mapBox = el('div', 'gallery-info__map');
      const miniMapShown = hasLocation && wide();
      if (hasLocation && !wide()) {
        // Phones: a button instead of the mini map, which would make the sheet scroll.
        const button = el('button', 'gallery-info__maplink');
        button.type = 'button';
        const pin = extraIcon('pin');
        if (pin) button.append(pin);
        button.append('Show on map');
        button.addEventListener('click', () => void openMapDialog(photo));
        parts.push(button);
        if (photo.approximate) parts.push(el('p', 'gallery-info__note', 'Location is approximate.'));
      } else if (hasLocation) {
        mapBox.title = 'Open a larger map';
        mapBox.addEventListener('click', () => void openMapDialog(photo));
        const expand = el('button', 'gallery-info__expand');
        expand.type = 'button';
        expand.setAttribute('aria-label', 'Open a larger map');
        const icon = extraIcon('expand');
        if (icon) expand.append(icon);
        expand.addEventListener('click', (e) => {
          e.stopPropagation();
          void openMapDialog(photo);
        });
        mapBox.append(expand);
        parts.push(mapBox);
        if (photo.approximate) parts.push(el('p', 'gallery-info__note', 'Location is approximate.'));
      } else {
        parts.push(el('p', 'gallery-info__note', 'No location shown for this photo.'));
      }
      miniMap?.remove();
      miniMap = undefined;
      miniLayer = undefined;
      panel.replaceChildren(...parts);
      applyInfoState();
      if (miniMapShown) void showOnMiniMap(mapBox, photo);
    }

    function applyInfoState(button?: HTMLElement | null) {
      const isWide = wide();
      pswp.element?.classList.toggle('gallery-info-hidden', isWide && infoHidden);
      pswp.element?.classList.toggle('gallery-sheet-open', !isWide && sheetOpen);
      const shown = isWide ? !infoHidden : sheetOpen;
      const toggle = button ?? pswp.element?.querySelector<HTMLElement>('.pswp__button--info-toggle');
      toggle?.setAttribute('aria-pressed', String(shown));
      toggle?.setAttribute('title', isWide ? (infoHidden ? 'Show info (i)' : 'Hide info (i)') : sheetOpen ? 'Hide details' : 'Show details');
      const more = infoPanel?.querySelector<HTMLElement>('.gallery-info__more');
      more?.setAttribute('aria-expanded', String(sheetOpen));
      more?.setAttribute('aria-label', sheetOpen ? 'Hide details' : 'Show details');
    }

    function setSheet(open: boolean) {
      sheetOpen = open;
      applyInfoState();
      if (infoPanel) infoPanel.scrollTop = 0;
    }

    function toggleInfo() {
      if (!wide()) {
        setSheet(!sheetOpen);
        return;
      }
      infoHidden = !infoHidden;
      localStorage.setItem(INFO_KEY, infoHidden ? '1' : '0');
      applyInfoState();
      pswp.updateSize(true);
      // Leaflet can't size a map drawn while hidden, so redraw on show.
      if (!infoHidden && infoPanel) renderInfo(infoPanel, list[pswp.currIndex]);
    }

    pswp.on('keydown', (e) => {
      const key = (e.originalEvent as KeyboardEvent).key;
      if (key === 'i' || key === 'I') {
        e.preventDefault();
        toggleInfo();
      }
    });

    // Share the photo's own page: the system share sheet where there is one
    // (phones, Safari, Edge), otherwise copy the link and show a tick.
    async function sharePhoto(button: HTMLElement) {
      const photo = list[pswp.currIndex];
      const url = new URL(`${BASE}${photo.slug}/`, location.origin).href;
      if (navigator.share) {
        try {
          await navigator.share({ title: photo.title, url });
        } catch {
          // Cancelled; nothing to do.
        }
        return;
      }
      try {
        await navigator.clipboard.writeText(url);
      } catch {
        window.prompt('Copy this link', url);
        return;
      }
      button.classList.add('is-copied');
      button.setAttribute('title', 'Link copied');
      setTimeout(() => {
        button.classList.remove('is-copied');
        button.setAttribute('title', 'Share');
      }, 2000);
    }

    pswp.on('uiRegister', () => {
      pswp.ui!.registerElement({
        name: 'share',
        order: 7,
        isButton: true,
        tagName: 'button',
        title: 'Share',
        ariaLabel: 'Share this photo',
        html: '<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" class="pswp__icn"><g class="gallery-share__icon" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 6v14M11 11l5-5 5 5"/><path d="M10 15H8v11h16V15h-2"/></g><path class="gallery-share__done" d="M9 16.5l4.5 4.5L23 11.5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
        onClick: (_e, button) => void sharePhoto(button)
      });
      pswp.ui!.registerElement({
        name: 'info-toggle',
        order: 8,
        isButton: true,
        tagName: 'button',
        html: '<svg viewBox="0 0 32 32" width="32" height="32" aria-hidden="true" class="pswp__icn"><circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" stroke-width="2"/><path d="M16 14.5v7M16 10.5v.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
        ariaLabel: 'Photo info',
        onInit: (button) => applyInfoState(button),
        onClick: () => toggleInfo()
      });
      pswp.ui!.registerElement({
        name: 'gallery-info',
        appendTo: 'root',
        isButton: false,
        order: 9,
        onInit: (panel, instance) => {
          infoPanel = panel;
          panel.classList.add('gallery-info');
          panel.setAttribute('aria-live', 'polite');
          instance.on('change', () => renderInfo(panel, list[instance.currIndex]));
          instance.on('afterInit', () => renderInfo(panel, list[instance.currIndex]));
        }
      });
    });

    const syncUrl = () => {
      const photo = list[pswp.currIndex];
      history.replaceState(null, '', `${BASE}${photo.slug}/${queryString(state)}`);
      document.title = `${photo.title} | Gallery | ${data.siteTitle}`;
    };
    pswp.on('change', syncUrl);
    pswp.on('afterInit', syncUrl);

    // Turning a phone or resizing a window across the breakpoint swaps the
    // panel between side panel and caption bar.
    let wasWide = wide();
    const onResize = () => {
      if (wide() === wasWide) return;
      wasWide = wide();
      applyInfoState();
      if (infoPanel) renderInfo(infoPanel, list[pswp.currIndex]);
    };
    window.addEventListener('resize', onResize);

    pswp.on('openingAnimationEnd', () => {
      dropFeature();
      // The arrows are hidden on touch screens, so say once that swiping works.
      if (list.length > 1 && !wide() && matchMedia('(pointer: coarse)').matches && !localStorage.getItem(HINT_KEY)) {
        localStorage.setItem(HINT_KEY, '1');
        const hint = el('div', 'gallery-swipe-hint', 'Swipe for more photos');
        hint.setAttribute('aria-hidden', 'true');
        pswp.element?.append(hint);
        setTimeout(() => hint.remove(), 3500);
      }
    });
    pswp.on('close', () => {
      history.replaceState(null, '', BASE + queryString(state));
      document.title = pageTitle;
      miniMap?.remove();
      window.removeEventListener('resize', onResize);
    });
    pswp.on('destroy', dropFeature);
    pswp.init();
  }

  render();

  if (data.openSlug && bySlug.has(data.openSlug)) {
    if (!currentList().some((p) => p.slug === data.openSlug)) {
      state.category = '';
      render();
    }
    const list = state.view === 'map' ? currentList().filter((p) => p.lat !== null) : currentList();
    void openLightbox(list.some((p) => p.slug === data.openSlug) ? list : currentList(), data.openSlug);
  }
}
