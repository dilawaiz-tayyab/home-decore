import heroComposition from '../assets/images/hero_composition_1798394392930.jpg';
import featuredLivingRoom from '../assets/images/featured_living_room_1798394394300.jpg';
import productRibbedVase from '../assets/images/product_ribbed_vase_1798394394356.jpg';
import productTexturedCushion from '../assets/images/product_textured_cushion_1798394394093.jpg';
import categoryCandles from '../assets/images/category_candles_1798394395921.jpg';
import categoryDecorAccents from '../assets/images/category_decor_accents_1798394395541.jpg';

export const HERO_SLIDES = [
  {
    id: 'timeless-living',
    kicker: 'TIMELESS LIVING',
    titleBefore: 'Elevate Your ',
    titleAccent: 'Space',
    description: 'Curated home decor for a more beautiful everyday.',
    ctaLabel: 'Shop the Collection',
    targetCategory: 'All',
    image: heroComposition,
    imageAlt:
      'Ribbed clear glass vase with deep burgundy branches, matte burgundy ceramic bowl, and minimalist plaster arch ornament on limestone console',
    caption: 'Autumn / Winter Object Study',
  },
  {
    id: 'quiet-interiors',
    kicker: 'LIVING ROOM EDIT',
    titleBefore: 'Calm in Every ',
    titleAccent: 'Detail',
    description:
      'Velvet warmth, brushed brass lighting, and tactile blue-grey linens layered for enduring comfort.',
    ctaLabel: 'Explore the Edit',
    targetCategory: 'Textiles',
    image: featuredLivingRoom,
    imageAlt:
      'Serene living room with deep burgundy velvet sofa, dusty blue-grey linen cushions, curved brass floor lamp, and ribbed ceramic vase',
    caption: 'The Mercer Living Edit',
  },
  {
    id: 'sculptural-forms',
    kicker: 'SCULPTURAL OBJECTS',
    titleBefore: 'Crafted to ',
    titleAccent: 'Linger',
    description:
      'Hand-finished stoneware bowls, carved travertine knots, and brass accents shaped for quiet shelves.',
    ctaLabel: 'Shop Decor Accents',
    targetCategory: 'Decor Accents',
    image: categoryDecorAccents,
    imageAlt:
      'Matte burgundy ceramic centerpiece bowl, carved travertine stone knot sculpture, and antique brass incense dish on travertine shelf',
    caption: 'Studio Stone & Clay Series',
  },
];

export const CATEGORIES = [
  {
    id: 'Vases',
    name: 'Vases',
    subtitle: 'Hand-thrown stoneware & fluted glass vessels',
    image: productRibbedVase,
    imageAlt: 'Artisanal matte ivory ribbed ceramic vase on limestone surface',
    itemCount: 2,
  },
  {
    id: 'Textiles',
    name: 'Textiles',
    subtitle: 'Woven bouclé cushions & brushed wool throws',
    image: productTexturedCushion,
    imageAlt: 'Textured dusty blue-grey woven cushion with burgundy piped edge',
    itemCount: 2,
  },
  {
    id: 'Candles',
    name: 'Candles',
    subtitle: 'Hand-poured soy blends & beeswax tapers',
    image: categoryCandles,
    imageAlt: 'Burgundy fluted glass candle, cream stoneware candle, and ivory tapers on stone tray',
    itemCount: 2,
  },
  {
    id: 'Decor Accents',
    name: 'Decor Accents',
    subtitle: 'Sculptural bowls, stone knots & brass objects',
    image: categoryDecorAccents,
    imageAlt: 'Deep burgundy ceramic centerpiece bowl, travertine knot, and brass incense dish',
    itemCount: 2,
  },
];

export const PRODUCTS = [
  {
    id: 'ribbed-ceramic-vase',
    name: 'Ribbed Ceramic Vase',
    category: 'Vases',
    price: 49.0,
    featured: true,
    image: productRibbedVase,
    imageAlt: 'Matte ivory ribbed ceramic vase with vertical fluting on stone pedestal',
    material: 'Unbleached matte stoneware',
    dimensions: '24 cm H × 13 cm W',
    origin: 'Small-batch studio kiln',
    description:
      'Wheel-thrown with subtle vertical fluting and left unglazed on the exterior for a quiet, chalky warmth. Waterproof interior glaze welcomes fresh seasonal branches or dried stems.',
    care: 'Hand wash gently with lukewarm water and mild soap.',
  },
  {
    id: 'textured-cushion',
    name: 'Textured Cushion',
    category: 'Textiles',
    price: 39.0,
    featured: true,
    image: productTexturedCushion,
    imageAlt: 'Square dusty blue-grey bouclé throw cushion with deep burgundy piping',
    material: 'Belgian linen & cotton bouclé',
    dimensions: '50 cm × 50 cm',
    origin: 'Loom-woven in Portugal',
    description:
      'Tactile slate blue-grey weave tailored with slender deep burgundy contrast piping and a concealed brass zipper. Includes a plush feather-down blend insert for effortless drape.',
    care: 'Spot clean cover or gentle cold dry clean.',
  },
  {
    id: 'fluted-glass-vase',
    name: 'Fluted Glass Vessel',
    category: 'Vases',
    price: 64.0,
    featured: false,
    image: heroComposition,
    imageAlt: 'Tall ribbed clear glass vase filled with deep burgundy foliage',
    material: 'Mouth-blown borosilicate glass',
    dimensions: '31 cm H × 15 cm W',
    origin: 'Artisan glasshouse',
    description:
      'Optical vertical ribbing catches shifting daylight and casts soft prismatic lines across pale plaster walls. Generously weighted base supports tall architectural branches.',
    care: 'Rinse with warm water; avoid abrasive sponges.',
  },
  {
    id: 'linen-drape-throw',
    name: 'Slate Linen Throw',
    category: 'Textiles',
    price: 88.0,
    featured: false,
    image: featuredLivingRoom,
    imageAlt: 'Soft blue-grey linen textiles layered across a deep burgundy velvet sofa',
    material: 'Washed European flax & merino',
    dimensions: '140 cm × 200 cm',
    origin: 'Family-run mill',
    description:
      'Garment-washed for a relaxed handfeel from day one, blending airy cool slate blue-grey tones with comforting weight across sofas, reading chairs, or layered beds.',
    care: 'Cold gentle cycle; line dry in shade.',
  },
  {
    id: 'sandalwood-amber-candle',
    name: 'Sandalwood & Amber Candle',
    category: 'Candles',
    price: 36.0,
    featured: false,
    image: categoryCandles,
    imageAlt: 'Fluted deep burgundy glass scented soy candle glowing warmly',
    material: 'Soy & beeswax blend, cotton wick',
    dimensions: '260 g · 55 hr burn time',
    origin: 'Hand-poured in small batches',
    description:
      'Notes of dry cedarwood, smoked amber, and crushed fig leaf housed in a reusable deep burgundy fluted glass vessel that filters candlelight into a warm evening glow.',
    care: 'Trim wick to 5 mm before each lighting.',
  },
  {
    id: 'ivory-taper-pair',
    name: 'Bergamot & Taper Set',
    category: 'Candles',
    price: 42.0,
    featured: false,
    image: categoryCandles,
    imageAlt: 'Stoneware jar candle paired with slender ivory taper candles in brass holders',
    material: 'Ceramic vessel & dripless wax',
    dimensions: '2 × 25 cm tapers + 1 stoneware jar',
    origin: 'Hand-dipped workshop',
    description:
      'An effortless table pairing combining our Bergamot & Fig stoneware jar candle with two hand-dipped ivory tapers that burn clean and evenly through long dinners.',
    care: 'Keep away from drafts for an even burn.',
  },
  {
    id: 'burgundy-ceramic-bowl',
    name: 'Burgundy Footed Bowl',
    category: 'Decor Accents',
    price: 58.0,
    featured: false,
    image: categoryDecorAccents,
    imageAlt: 'Shallow matte deep burgundy ceramic centerpiece bowl on travertine shelf',
    material: 'High-fired stoneware clay',
    dimensions: '28 cm Ø × 9 cm H',
    origin: 'Studio ceramics atelier',
    description:
      'Low architectural silhouette resting on a recessed pedestal foot, finished in our signature matte oxblood-burgundy glaze for entry consoles or dining centerpieces.',
    care: 'Wipe clean with a soft dry cloth.',
  },
  {
    id: 'travertine-knot-object',
    name: 'Travertine Knot Sculpture',
    category: 'Decor Accents',
    price: 54.0,
    featured: false,
    image: categoryDecorAccents,
    imageAlt: 'Hand-carved pale travertine stone knot sculpture beside antique brass dish',
    material: 'Solid honed Roman travertine',
    dimensions: '14 cm L × 11 cm W',
    origin: 'Hand-carved natural stone',
    description:
      'Each piece carries organic mineral veining and subtle matte pores, anchoring open shelving, stacked art books, or bedside trays with tactile calm.',
    care: 'Dust gently; keep dry to preserve finish.',
  },
];

export const INSPIRATION_STORIES = [
  {
    id: 'story-light-shadow',
    label: 'Atmosphere',
    title: 'Styling with Morning Light & Shadow',
    excerpt:
      'How quiet plaster tones, ribbed glass vessels, and deep burgundy foliage soften bright architectural rooms throughout the day.',
    image: heroComposition,
    imageAlt: 'Natural morning window light hitting a glass vase and plaster arch',
  },
  {
    id: 'story-color-harmony',
    label: 'Color Study',
    title: 'Pairing Soft Blue-Grey with Burgundy Velvet',
    excerpt:
      'Balancing cool mist walls and slate textiles against the grounding warmth of a deep oxblood sofa and brushed brass lamps.',
    image: featuredLivingRoom,
    imageAlt: 'Burgundy velvet sofa balanced against soft blue-grey living room walls',
  },
  {
    id: 'story-ritual-scent',
    label: 'Evening Ritual',
    title: 'Layering Scent, Stone & Candlelight',
    excerpt:
      'Building a calm bedside or coffee table vignette with honed travertine trays, ceramic vessels, and warm cedarwood taper light.',
    image: categoryCandles,
    imageAlt: 'Curated candles and tapers arranged on a travertine stone tray',
  },
];

export const FEATURED_IMAGES = {
  livingRoom: featuredLivingRoom,
  livingRoomAlt:
    'Luxurious living room featuring a deep burgundy velvet sofa, dusty blue cushions, brass floor lamp, and ribbed ceramic vase with red branches',
};

export const FREE_SHIPPING_THRESHOLD = 120;
