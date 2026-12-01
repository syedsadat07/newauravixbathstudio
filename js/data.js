/* Auravix Bath Studio: catalogue + imagery.
   All photos are free-to-use Unsplash images (https://unsplash.com/license).
   Replace the IDs with your own product photography when ready. */

window.AVX = window.AVX || {};

AVX.img = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

AVX.hero = [
  { id: '1781344334947-60c704bafd51', kicker: 'The Stone Edit', title: 'Bathrooms, beautifully composed', cta: 'Explore Tiles', href: '#shop', cat: 'tiles' },
  { id: '1754522711595-84428937b07a', kicker: 'Light & Texture', title: 'Sculpted light for quiet rituals', cta: 'Explore Decorative Lights', href: '#shop', cat: 'lights' },
  { id: '1756079664354-34944e001f6d', kicker: 'Bespoke Renovation', title: 'Designed, supplied & built in 30 days', cta: 'Book a Slot', consult: true },
];

AVX.collections = [
  { label: 'Tiles', id: '1566041510394-cf7c8fe21800', cat: 'tiles' },
  { label: 'Decorative Lights', id: '1540932239986-30128078f3c5', cat: 'lights' },
  { label: 'Complete Bathrooms', id: '1733426107854-ee00a25d72a7', href: '#bespoke' },
];

AVX.products = [
  // Tiles (sold on enquiry, no public prices)
  { id: 't1', cat: 'tiles', name: 'Carrara Bianco', img: '1566041510394-cf7c8fe21800', type: 'Marble', finish: 'Polished', size: '60 × 120 cm', badge: 'Bestseller' },
  { id: 't2', cat: 'tiles', name: 'Nero Marquina', img: '1786673211400-90f79d15b1ff', type: 'Marble', finish: 'Polished', size: '60 × 120 cm' },
  { id: 't5', cat: 'tiles', name: 'Sage Checker', img: '1523350165414-082d792c4bcc', type: 'Ceramic', finish: 'Gloss', size: '20 × 20 cm' },
  { id: 't6', cat: 'tiles', name: 'Lagoon Mosaic', img: '1782765251734-d9996623016e', type: 'Mosaic', finish: 'Gloss', size: '30 × 30 sheet', badge: 'Trending' },
  { id: 't7', cat: 'tiles', name: 'Ivory Subway', img: '1781445781804-dff17e05bd53', type: 'Ceramic', finish: 'Gloss', size: '7.5 × 30 cm' },
  { id: 't12', cat: 'tiles', name: 'Emerald Zellige', img: '1778423618443-6a9c410a98ec', type: 'Mosaic', finish: 'Gloss', size: '10 × 10 cm' },
  { id: 'm3', cat: 'tiles', edit: true, name: 'Statuario Gold', img: '1690049098415-29f96fca22c0', type: 'Marble', finish: 'High Gloss', size: '120 × 240 cm slab', badge: 'Signature' },
  { id: 'm7', cat: 'tiles', edit: true, name: 'Ivory Onyx', img: '1532467411038-57680e3dc0f1', type: 'Onyx', finish: 'Polished', size: '80 × 160 cm', badge: 'Backlit-ready' },
  // Wall lights
  { id: 'w1', cat: 'wall', name: 'Luna Half-Moon Sconce', img: '1762631817831-c3e7ee1b1467', type: 'Sconce', finish: 'Brass', size: 'IP44 · 30 cm', badge: 'Bestseller' },
  { id: 'w2', cat: 'wall', name: 'Ribbon Spiral Light', img: '1790605762222-62b40faaa6da', type: 'Sconce', finish: 'Black & Gold', size: 'IP44 · 28 cm', badge: 'New' },
  { id: 'w3', cat: 'wall', name: 'Duo Up-Down Cylinder', img: '1791387517186-65994b58df13', type: 'Cylinder', finish: 'Brushed Steel', size: 'IP54 · 18 cm' },
  { id: 'w4', cat: 'wall', name: 'Heritage Brass Sconce', img: '1753912180048-beeddfe216b2', type: 'Classic', finish: 'Brass', size: 'IP44 · 42 cm' },
  { id: 'w5', cat: 'wall', name: 'Edison Swing Arm', img: '1758899065692-bbbb0ddfb46d', type: 'Classic', finish: 'Bronze', size: 'IP44 · 35 cm' },
  { id: 'w6', cat: 'wall', name: 'Crystal Candle Sconce', img: '1783008918134-1c3b5cabc908', type: 'Classic', finish: 'Chrome', size: 'IP44 · 25 cm' },
  // Pendant lights
  { id: 'p1', cat: 'pendant', name: 'Copper Bell Cluster', img: '1540932239986-30128078f3c5', type: 'Cluster', finish: 'Copper', size: 'IP44 · 5 lights', badge: 'Bestseller' },
  { id: 'p2', cat: 'pendant', name: 'Nordic Dome', img: '1565814329452-e1efa11c5b89', type: 'Dome', finish: 'Matte White', size: 'IP44 · Ø 28 cm' },
  { id: 'p3', cat: 'pendant', name: 'Trio Cone Pendants', img: '1759922221495-78755ac90d70', type: 'Cluster', finish: 'Brass', size: 'IP44 · 3 lights' },
  { id: 'p4', cat: 'pendant', name: 'Midnight Gold Drum', img: '1568146687696-427782f92379', type: 'Dome', finish: 'Black & Gold', size: 'IP44 · Ø 32 cm', badge: 'Trending' },
  { id: 'p5', cat: 'pendant', name: 'Atelier Black Dome', img: '1553604588-20fc10d843a7', type: 'Dome', finish: 'Matte Black', size: 'IP44 · Ø 30 cm' },
  { id: 'p6', cat: 'pendant', name: 'Clear Globe Duo', img: '1589173956121-8891103b66b0', type: 'Glass', finish: 'Clear Glass', size: 'IP44 · Ø 22 cm', badge: 'New' },
];

AVX.FILTERS = {
  tiles: ['Marble', 'Onyx', 'Ceramic', 'Mosaic'],
  // Decorative Lights = wall lights + pendant lights (filtered by their own category)
  lights: ['Wall Lights', 'Pendant Lights'],
};

AVX.lookbook = [
  { id: '1765745518673-b562b7304a53', title: 'The Walnut Suite', where: 'Whitefield, Bengaluru', style: 'warm', tall: true },
  { id: '1771372012124-f7696f374a5a', title: 'Soft Linen', where: 'Bandra, Mumbai', style: 'minimal' },
  { id: '1763485955998-a9284d042d50', title: 'Twin Sconce Vanity', where: 'Gurugram', style: 'warm' },
  { id: '1763485956232-45c74e1e8610', title: 'Arch & Pendant', where: 'Koramangala, Bengaluru', style: 'minimal', tall: true },
  { id: '1742134131017-44d377a611b1', title: 'Backlit Calm', where: 'Jubilee Hills, Hyderabad', style: 'minimal' },
  { id: '1770987685744-630d3c2494bd', title: 'Forest Green Vanity', where: 'Baner, Pune', style: 'classic' },
  { id: '1771681278446-6f8eb0c7323f', title: 'Oval & Oak', where: 'Indiranagar, Bengaluru', style: 'classic', tall: true },
  { id: '1584622650111-993a426fbf0a', title: 'Marble Retreat', where: 'Adyar, Chennai', style: 'luxe' },
  { id: '1765766600805-e75c44124d2c', title: 'Nero Shower Suite', where: 'Juhu, Mumbai', style: 'luxe', tall: true },
  { id: '1792270219825-f6a8761472e5', title: 'Grigio & Oak', where: 'Sadashivanagar, Bengaluru', style: 'warm' },
  { id: '1782805153147-ae88914fb45d', title: 'Midnight Marble', where: 'Vasant Vihar, Delhi', style: 'luxe' },
  { id: '1631889993959-41b4e9c6e3c5', title: 'Nero Spa', where: 'Powai, Mumbai', style: 'luxe' },
];

AVX.studios = [
  { city: 'Bengaluru', area: 'Indiranagar', id: '1638799869566-b17fa794c4de' },
  { city: 'Mumbai', area: 'Lower Parel', id: '1650894622076-e09ab837c502' },
  { city: 'Hyderabad', area: 'Jubilee Hills', id: '1696987007764-7f8b85dd3033' },
  { city: 'Delhi NCR', area: 'Golf Course Rd', id: '1712878696612-cca889b13e1d' },
];

/* Pendant lamp rail (js/lamp-rail.js). Photos: transparent 2:3 cut-outs (off + lit), hosted on cdn.21st.dev.
   Replace with your own photography of the same framing when ready. */
const LAMP_CDN = 'https://cdn.21st.dev/assets/mirror/';
AVX.pendants = [
  { id: 'dome-enamel', name: 'Enamel Dome · Forest', drop: 0.62,
    description: 'Glossy forest-green enamel over steel, with a bright white reflector inside.',
    details: ['E27 · 4 W filament LED', 'Ø 38 cm shade', '1.5 m fabric cord'],
    image: LAMP_CDN + 'fc/fcfdfbf3d62f14d97eb23453aa9fe6772f7c09b521226442621e4f187d79b4d6.webp',
    imageOn: LAMP_CDN + '2d/2d2990c7f5d56e69848237695a204baf6a366d180facb94c62b78cdc3e37dd13.webp' },
  { id: 'glass-globe', name: 'Glass Globe · Clear', drop: 0.9,
    description: 'Hand-blown clear glass around an exposed filament and a brass socket.',
    details: ['E27 · 4 W filament LED', 'Ø 25 cm globe', 'Brass socket'],
    image: LAMP_CDN + 'ba/ba2f12a44156865baeb4c1173a7d320384edc5156dcaf1d4e44e684ae780ba57.webp',
    imageOn: LAMP_CDN + 'a5/a55502eb9cf6cac0bd52969eb61bb546a478e861f3568aad6875e4dad5c03f6e.webp' },
  { id: 'cone-brass', name: 'Brass Cone · Brushed', drop: 0.74,
    description: 'A tall cone of brushed brass that throws a tight pool of light.',
    details: ['GU10 · 5 W LED', 'Ø 22 × 34 cm', 'Brushed brass'],
    image: LAMP_CDN + '96/968b92c5f3adc4a3f45d627f339fa2c4017a70a0d57f7c68b8a0c5b4ace6aef3.webp',
    imageOn: LAMP_CDN + 'cc/cc2aa1c7f32e04bc950f63274f28986c573a8ad2c27f84eef148191a1178d424.webp' },
  { id: 'rattan-weave', name: 'Rattan Weave · Natural', drop: 1,
    description: 'Hand-woven rattan in a wide bell that scatters soft, patterned light.',
    details: ['E27 · 6 W LED', 'Ø 45 cm bell', 'Natural rattan'],
    image: LAMP_CDN + '12/1237597f711ee8334bad09432954cf04fe8cc104877dece6d0986441e59030a9.webp',
    imageOn: LAMP_CDN + '39/394b02f1dff0096ebace53699c42c4d817dfffd5aff943d888454a83036ce1fb.webp' },
  { id: 'paper-lantern', name: 'Paper Lantern · Washi', drop: 0.68,
    description: 'White paper over a fine bamboo frame for a soft, even glow.',
    details: ['E27 · 4 W LED', 'Ø 40 cm sphere', 'Bamboo frame'],
    image: LAMP_CDN + 'dd/dd85e367f381884fa9147495c1025af4faed8a2f7ec1bc3cd82bbdc9a3c2815b.webp',
    imageOn: LAMP_CDN + 'a9/a9e6b40b11b3abca1a39acd32489b66f6094f3ecb5361862c16a1d36599ad60c.webp' },
  { id: 'concrete-cone', name: 'Concrete Cone · Ash', drop: 0.86,
    description: 'Cast grey concrete with a pale inner face and a wide, low cone.',
    details: ['E27 · 6 W LED', 'Ø 40 cm shade', 'Cast concrete'],
    image: LAMP_CDN + 'a8/a89caec23d33213a849f40b76789ead7c88f0c2d91eb7e91e60987c72e566032.webp',
    imageOn: LAMP_CDN + 'b1/b17f53b4eb8ff9d544bc2ce66802e46c7134d760cd225f9059aec2f7799ffbb7.webp' },
  { id: 'fluted-glass', name: 'Fluted Glass · Opal', drop: 0.58,
    description: 'Ribbed opal glass that softens the bulb into a column of light.',
    details: ['E27 · 4 W LED', 'Ø 18 × 22 cm', 'Opal glass'],
    image: LAMP_CDN + '14/14f8418ed6724766526e9d3efb7130163b8f6bc8cd784452ea4afdcaa980d818.webp',
    imageOn: LAMP_CDN + '14/141699616e79db6eeb2667ff7dcd106822e1cb408dd4ea2c7fe5c42fa52b957f.webp' },
  { id: 'copper-bell', name: 'Copper Bell · Polished', drop: 0.8,
    description: 'Polished copper outside and a white enamel bell inside.',
    details: ['E27 · 6 W LED', 'Ø 36 cm bell', 'Polished copper'],
    image: LAMP_CDN + '3d/3d6d7c813c8d408fff25a92204f49cfcfa3cdf445e27b21b350c666177380c47.webp',
    imageOn: LAMP_CDN + 'bf/bf643df2bd7d8eb4af9aeeffa53c5ff6dca49f702b88bde2a584697ca82aa862.webp' },
];

/* Brand logos for the "Featuring fixtures & finishes from" marquee (js/main.js).
   Sources: Wikimedia Commons, and kajariaceramics.com for Kajaria. Only list brands you stock or are permitted to show.
   h = logo height in px (square or tall logos get a bit more so they read at the same visual size). */
AVX.brands = [
  { alt: 'Jaquar', src: 'https://upload.wikimedia.org/wikipedia/commons/d/d8/Official_Jaquar_Group_Logo.png', h: 34 },
  { alt: 'Kohler', src: 'https://upload.wikimedia.org/wikipedia/commons/4/4a/Kohler_logo.svg', h: 24 },
  { alt: 'Grohe', src: 'https://upload.wikimedia.org/wikipedia/commons/2/27/Grohe_AG_Logo.svg', h: 36 },
  { alt: 'Kajaria', src: 'https://www.kajariaceramics.com/images/logo-dark.svg', h: 28 },
  { alt: 'Hansgrohe', src: 'https://upload.wikimedia.org/wikipedia/commons/d/d2/Hansgrohe-Logo.svg', h: 18 },
  { alt: 'Somany', src: 'https://upload.wikimedia.org/wikipedia/commons/6/60/Somany-logo.png', h: 40 },
];

/* Journal articles (Blog section). Each card opens the full article in the reader.
   body is trusted HTML written here (not user input). */
AVX.posts = [
  {
    id: 'choosing-tiles',
    title: 'How to choose bathroom tiles that still look good in ten years',
    category: 'Tiles',
    read: '5 min read',
    date: 'November 2026',
    img: '1566041510394-cf7c8fe21800',
    excerpt: 'Slip ratings, grout, large formats and why the floor and the shower wall need different tiles. A practical guide before you visit the showroom.',
    body: `
      <p>Most tile regrets are not about colour. They come from choosing a tile that was right for a living room and wrong for a wet room. Before you fall for a finish, check these four things.</p>
      <h3>1. Treat the floor and the walls differently</h3>
      <p>A polished marble-look tile is beautiful on a feature wall and risky underfoot. For floors, and especially the shower area, choose a <b>matte or textured finish with a good slip rating</b> (R10 or higher, or a wet-pendulum value of 36+). Save high gloss for walls, where it bounces light and wipes clean.</p>
      <h3>2. Go large, but not everywhere</h3>
      <p>Large-format tiles (60 × 120 cm and up) mean fewer grout lines, which makes a small bathroom feel calmer and is easier to clean. In a shower that slopes to a drain, smaller tiles or a linear drain work better, because big slabs cannot follow the fall of the floor.</p>
      <h3>3. Grout matters as much as the tile</h3>
      <p>Cement grout in a shower will darken and stain within a year or two. Ask for <b>epoxy grout</b> in wet zones: it costs more, but it is waterproof, stain-resistant and keeps its colour. Pick a grout one shade darker than the tile on floors and a matching shade on walls.</p>
      <h3>4. Order extra, from the same batch</h3>
      <p>Tiles vary slightly between production batches. Order 10% extra (15% for patterned layouts or herringbone) from the same batch, and keep a box after the work is done. If a tile ever cracks, you will have a perfect match.</p>
      <p>Bring a photo of your bathroom when you visit a studio. Seeing a sample in your own light, next to your vanity and lighting choices, is the quickest way to know if a tile is right.</p>`,
  },
  {
    id: 'layering-light',
    title: 'Layering light in a bathroom: sconces, pendants and IP ratings',
    category: 'Lighting',
    read: '4 min read',
    date: 'November 2026',
    img: '1762631817831-c3e7ee1b1467',
    excerpt: 'One ceiling light makes every bathroom feel flat. Here is how we plan task, ambient and accent light, and which lights are safe near water.',
    body: `
      <p>A single ceiling light casts shadows exactly where you need to see: under your eyes, chin and jaw at the mirror. Good bathroom lighting uses three layers, each on its own switch or dimmer.</p>
      <h3>Task light at the mirror</h3>
      <p>Place a pair of <b>wall sconces on either side of the mirror</b>, roughly at eye level (about 150–165 cm from the floor). Light from both sides fills in shadows evenly, which is why it beats a single light above the mirror. Choose a warm-white LED around 2700–3000K with a high colour rendering index (CRI 90+) so skin tones look natural.</p>
      <h3>Ambient light for the room</h3>
      <p>This is the general glow: recessed downlights, a cove strip behind a mirror or along a niche, or a ceiling fitting. Put it on a dimmer. Bright for cleaning, low for a late-night visit without waking yourself up.</p>
      <h3>Accent light for character</h3>
      <p>A statement <b>pendant over a freestanding tub</b> or a lit niche is what makes a bathroom feel finished. Keep pendants away from showers and make sure the bottom of the fitting is well above head height.</p>
      <h3>Read the IP rating</h3>
      <p>Every light near water needs an ingress protection (IP) rating. As a rule of thumb: inside the shower or bath zone, IP65 or higher; within reach of water splashes and above the basin, at least IP44; elsewhere in the room, IP20 is acceptable. Every light in our collection is rated for bathrooms, and our electricians install them to these zones.</p>
      <p>Plan the lighting before tiling starts. Wires for sconces need to be in the wall, at the right height, before the first tile goes up.</p>`,
  },
  {
    id: 'thirty-days',
    title: 'What happens in a 30-day bathroom renovation, week by week',
    category: 'Renovation',
    read: '6 min read',
    date: 'November 2026',
    img: '1756079664354-34944e001f6d',
    excerpt: 'From the first site visit to the deep clean at handover. What to expect each week, and the decisions you need to make before work starts.',
    body: `
      <p>A bathroom renovation feels disruptive mostly when you do not know what comes next. This is how a typical Auravix project runs once the design and quote are approved.</p>
      <h3>Before day one: decisions, not demolition</h3>
      <p>The most important work happens before anyone picks up a hammer. Tiles, sanitaryware, fittings and lights are all chosen and ordered in advance, so nothing stalls mid-project waiting for a delivery. If you make every choice up front, the 30 days hold.</p>
      <h3>Week 1: strip out and services</h3>
      <p>We protect the rest of your home, remove old tiles and fixtures, and open the walls and floor. New plumbing lines and electrical points go in exactly where the design needs them: the shower mixer, the vanity, the sconces either side of the mirror.</p>
      <h3>Week 2: waterproofing, and a test</h3>
      <p>Floors and wet walls get a two-coat waterproofing membrane, sealed into corners and around pipes. Then we <b>flood-test the floor for 24 to 48 hours</b> before tiling. It is the one step you never see afterwards, and the one that decides whether you have a leak in three years.</p>
      <h3>Week 3: tiling and finishes</h3>
      <p>Wall and floor tiles are laid to the planned layout, with niches and ledges built in, then grouted (epoxy in wet zones). This is when the room suddenly starts to look like the design.</p>
      <h3>Week 4: fit out and handover</h3>
      <p>The vanity, WC, shower glass, mirror and lights are installed and tested. We clean everything thoroughly, walk you through the room, and hand over your warranty and care notes.</p>
      <p>Bigger layout changes, like moving a WC or converting a bath to a walk-in shower, can add a week or so. We will tell you at the site visit, before you commit.</p>`,
  },
];
