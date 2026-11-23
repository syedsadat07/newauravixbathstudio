/* Auravix Bath Studio: catalogue + imagery.
   All photos are free-to-use Unsplash images (https://unsplash.com/license).
   Replace the IDs with your own product photography when ready. */

window.AVX = window.AVX || {};

AVX.img = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

AVX.hero = [
  { id: '1781344334947-60c704bafd51', kicker: 'The Stone Edit', title: 'Bathrooms, beautifully composed', cta: 'Explore Tiles', href: '#shop', cat: 'tiles' },
  { id: '1754522711595-84428937b07a', kicker: 'Light & Texture', title: 'Sculpted light for quiet rituals', cta: 'Explore Wall Lights', href: '#shop', cat: 'wall' },
  { id: '1756079664354-34944e001f6d', kicker: 'Bespoke Renovation', title: 'Designed, supplied & built in 30 days', cta: 'Book a Free Site Visit', consult: true },
];

AVX.collections = [
  { label: 'Tiles', id: '1566041510394-cf7c8fe21800', cat: 'tiles' },
  { label: 'Wall Lights', id: '1762631817831-c3e7ee1b1467', cat: 'wall' },
  { label: 'Pendant Lights', id: '1540932239986-30128078f3c5', cat: 'pendant' },
  { label: 'Complete Bathrooms', id: '1733426107854-ee00a25d72a7', href: '#bespoke' },
];

AVX.products = [
  // Tiles (price per sq ft)
  { id: 't1', cat: 'tiles', name: 'Carrara Bianco', img: '1566041510394-cf7c8fe21800', type: 'Marble', finish: 'Polished', size: '60 × 120 cm', badge: 'Bestseller' },
  { id: 't2', cat: 'tiles', name: 'Nero Marquina', img: '1786673211400-90f79d15b1ff', type: 'Marble', finish: 'Polished', size: '60 × 120 cm' },
  { id: 't5', cat: 'tiles', name: 'Sage Checker', img: '1523350165414-082d792c4bcc', type: 'Ceramic', finish: 'Gloss', size: '20 × 20 cm' },
  { id: 't6', cat: 'tiles', name: 'Lagoon Mosaic', img: '1782765251734-d9996623016e', type: 'Mosaic', finish: 'Gloss', size: '30 × 30 sheet', badge: 'Trending' },
  { id: 't7', cat: 'tiles', name: 'Ivory Subway', img: '1781445781804-dff17e05bd53', type: 'Ceramic', finish: 'Gloss', size: '7.5 × 30 cm' },
  { id: 't8', cat: 'tiles', name: 'Rhombus Relief', img: '1580398562556-d33329a0f29b', type: 'Ceramic', finish: 'Matte', size: '20 × 23 cm' },
  { id: 't9', cat: 'tiles', name: 'Wave 3D Wall', img: '1765556556784-7656ee0a1bd8', type: 'Ceramic', finish: 'Matte', size: '30 × 30 cm' },
  { id: 't10', cat: 'tiles', name: 'Rosa Portogallo', img: '1554755229-ca4470e07232', type: 'Marble', finish: 'Honed', size: '60 × 60 cm', badge: 'New' },
  { id: 't11', cat: 'tiles', name: 'Azulejo Encaustic', img: '1551893478-d726eaf0442c', type: 'Mosaic', finish: 'Matte', size: '20 × 20 cm' },
  { id: 't12', cat: 'tiles', name: 'Emerald Zellige', img: '1778423618443-6a9c410a98ec', type: 'Mosaic', finish: 'Gloss', size: '10 × 10 cm' },
  // The Marble Edit: large-format luxury slabs (black & gold, onyx, statuario)
  { id: 'm1', cat: 'tiles', edit: true, name: 'Nero Oro', img: '1639674243146-1368706211d3', type: 'Marble', finish: 'High Gloss', size: '120 × 240 cm slab', badge: 'Signature' },
  { id: 'm2', cat: 'tiles', edit: true, name: 'Nero Portoro Rosé', img: '1738664926458-d8ca7f56549f', type: 'Marble', finish: 'High Gloss', size: '80 × 160 cm' },
  { id: 'm3', cat: 'tiles', edit: true, name: 'Statuario Gold', img: '1690049098415-29f96fca22c0', type: 'Marble', finish: 'High Gloss', size: '120 × 240 cm slab', badge: 'Signature' },
  { id: 'm4', cat: 'tiles', edit: true, name: 'Calacatta Oro', img: '1690049089775-b915262c89d0', type: 'Marble', finish: 'Polished', size: '80 × 160 cm' },
  { id: 'm5', cat: 'tiles', edit: true, name: 'Blue Roma Gold', img: '1786673208615-8847e4547cd4', type: 'Marble', finish: 'High Gloss', size: '120 × 240 cm slab', badge: 'New' },
  { id: 'm6', cat: 'tiles', edit: true, name: 'Emperador Dark', img: '1694381873598-0ce94687485d', type: 'Marble', finish: 'Polished', size: '80 × 160 cm' },
  { id: 'm7', cat: 'tiles', edit: true, name: 'Ivory Onyx', img: '1532467411038-57680e3dc0f1', type: 'Onyx', finish: 'Polished', size: '80 × 160 cm', badge: 'Backlit-ready' },
  { id: 'm8', cat: 'tiles', edit: true, name: 'Copper Onyx', img: '1633299264475-e8796606b870', type: 'Onyx', finish: 'High Gloss', size: '80 × 160 cm' },
  { id: 'm9', cat: 'tiles', edit: true, name: 'Emerald Onyx', img: '1539622106114-e0df812097e6', type: 'Onyx', finish: 'High Gloss', size: '60 × 120 cm', badge: 'New' },
  { id: 'm10', cat: 'tiles', edit: true, name: 'Verde Guatemala', img: '1532644440111-bc94f97955c1', type: 'Marble', finish: 'Polished', size: '60 × 120 cm' },
  { id: 'm11', cat: 'tiles', edit: true, name: 'Azul Macaubas', img: '1547628641-ec2098bb5812', type: 'Marble', finish: 'Honed', size: '60 × 120 cm' },
  { id: 'm12', cat: 'tiles', edit: true, name: 'Grigio Silk', img: '1603369425250-b276f2006ec0', type: 'Marble', finish: 'Satin', size: '80 × 160 cm' },
  { id: 'm13', cat: 'tiles', edit: true, name: 'Silver Travertino', img: '1699982756902-2252fd1070be', type: 'Marble', finish: 'Honed', size: '60 × 120 cm' },
  // Wall lights (price per piece)
  { id: 'w1', cat: 'wall', name: 'Luna Half-Moon Sconce', img: '1762631817831-c3e7ee1b1467', type: 'Sconce', finish: 'Brass', size: 'IP44 · 30 cm', price: 7890, badge: 'Bestseller' },
  { id: 'w2', cat: 'wall', name: 'Ribbon Spiral Light', img: '1790605762222-62b40faaa6da', type: 'Sconce', finish: 'Black & Gold', size: 'IP44 · 28 cm', price: 8490, badge: 'New' },
  { id: 'w3', cat: 'wall', name: 'Duo Up-Down Cylinder', img: '1791387517186-65994b58df13', type: 'Cylinder', finish: 'Brushed Steel', size: 'IP54 · 18 cm', price: 4790 },
  { id: 'w4', cat: 'wall', name: 'Heritage Brass Sconce', img: '1753912180048-beeddfe216b2', type: 'Classic', finish: 'Brass', size: 'IP44 · 42 cm', price: 9290 },
  { id: 'w5', cat: 'wall', name: 'Edison Swing Arm', img: '1758899065692-bbbb0ddfb46d', type: 'Classic', finish: 'Bronze', size: 'IP44 · 35 cm', price: 6290 },
  { id: 'w6', cat: 'wall', name: 'Crystal Candle Sconce', img: '1783008918134-1c3b5cabc908', type: 'Classic', finish: 'Chrome', size: 'IP44 · 25 cm', price: 7490 },
  // Pendant lights (price per piece)
  { id: 'p1', cat: 'pendant', name: 'Copper Bell Cluster', img: '1540932239986-30128078f3c5', type: 'Cluster', finish: 'Copper', size: 'IP44 · 5 lights', price: 24900, badge: 'Bestseller' },
  { id: 'p2', cat: 'pendant', name: 'Nordic Dome', img: '1565814329452-e1efa11c5b89', type: 'Dome', finish: 'Matte White', size: 'IP44 · Ø 28 cm', price: 6490 },
  { id: 'p3', cat: 'pendant', name: 'Trio Cone Pendants', img: '1759922221495-78755ac90d70', type: 'Cluster', finish: 'Brass', size: 'IP44 · 3 lights', price: 15900 },
  { id: 'p4', cat: 'pendant', name: 'Midnight Gold Drum', img: '1568146687696-427782f92379', type: 'Dome', finish: 'Black & Gold', size: 'IP44 · Ø 32 cm', price: 8990, badge: 'Trending' },
  { id: 'p5', cat: 'pendant', name: 'Atelier Black Dome', img: '1553604588-20fc10d843a7', type: 'Dome', finish: 'Matte Black', size: 'IP44 · Ø 30 cm', price: 7290 },
  { id: 'p6', cat: 'pendant', name: 'Clear Globe Duo', img: '1589173956121-8891103b66b0', type: 'Glass', finish: 'Clear Glass', size: 'IP44 · Ø 22 cm', price: 9890, badge: 'New' },
];

AVX.FILTERS = {
  tiles: ['Marble', 'Onyx', 'Ceramic', 'Mosaic'],
  wall: ['Sconce', 'Cylinder', 'Classic'],
  pendant: ['Dome', 'Cluster', 'Glass'],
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
