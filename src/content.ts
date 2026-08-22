export type WorldId = 'dali' | 'teacasso' | 'michaelangelo'

export interface RoomDef {
  id: string
  label: string
}

export const rooms: RoomDef[] = [
  { id: 'opening', label: 'Opening' },
  { id: 'dali', label: "Dalí's Coffee" },
  { id: 'teacasso', label: 'Teacasso' },
  { id: 'michaelangelo', label: 'Michaelangelo' },
  { id: 'about', label: 'About' },
  { id: 'process', label: 'Process' },
  { id: 'contact', label: 'Contact' },
]

export interface WorldDef {
  id: WorldId
  name: string
  movement: string
  tagline: string
  cta: string
}

export const worlds: Record<WorldId, WorldDef> = {
  dali: {
    id: 'dali',
    name: "Dalí's Coffee",
    movement: 'Surrealism',
    tagline: 'Savor The Moment',
    cta: "Enter Dalí's Dream",
  },
  teacasso: {
    id: 'teacasso',
    name: 'Teacasso',
    movement: 'Cubism',
    tagline: 'This is not just tea. This is the art of inspiration.',
    cta: 'Discover Teacasso',
  },
  michaelangelo: {
    id: 'michaelangelo',
    name: 'Michaelangelo',
    movement: 'Renaissance',
    tagline: 'Timeless. Sculptural. Luxurious.',
    cta: 'Enter Michaelangelo',
  },
}

export const siteMeta = {
  title: 'A Sip of Art',
  subtitle: 'Every drink is a masterpiece.',
}

export interface Product {
  id: string
  name: string
  tagline?: string
  description: string
  hasPhoto?: boolean
  /** Temperature line, where a product belongs to one (Teacasso / Michaelangelo). */
  temp?: 'hot' | 'cold'
  /** Key into a world's photo map, when a real packaging shot exists for this product. */
  photoKey?: string
}

export const daliProducts: Product[] = [
  {
    id: 'memory',
    name: 'Memory',
    tagline: 'Savor The Moment',
    description:
      "A rounded, chocolate-forward espresso blend built for the sip you'll actually remember — deep, warm, and unhurried.",
    photoKey: 'memory',
  },
  {
    id: 'reflection',
    name: 'Reflection',
    description:
      'Full-bodied decaf that never asks you to compromise on depth — all the ritual, none of the 2am consequences.',
    photoKey: 'reflection',
  },
  {
    id: 'enigma',
    name: 'Enigma',
    description: 'A brighter filter coffee with a citrus-edged finish, roasted to stay interesting cup after cup.',
    photoKey: 'enigma',
  },
  {
    id: 'greek-coffee',
    name: 'Greek Coffee (Ελληνικός)',
    description:
      'Finely milled and slow-brewed the traditional way — a small, strong cup with real Aegean roots.',
    photoKey: 'greek-coffee',
  },
  {
    id: 'metamorfosis',
    name: 'Metamorfosis',
    description: "Instant coffee that actually tastes like it was ground this morning — proof instant doesn't mean lesser.",
    photoKey: 'metamorfosis',
  },
]

export const teacassoProducts: Product[] = [
  {
    id: 'peach',
    name: 'Peach',
    temp: 'cold',
    description: 'A cold-brewed pour with ripe stone-fruit sweetness — clean, bright, and endlessly refillable.',
    photoKey: 'peach',
  },
  {
    id: 'lemon',
    name: 'Lemon',
    temp: 'cold',
    description: 'Sharp citrus over cold tea, cut to stay refreshing rather than sour. Summer in a glass.',
    photoKey: 'lemon',
  },
  {
    id: 'mint',
    name: 'Mint',
    temp: 'cold',
    description: 'Cool, green, and quietly bracing — the palate-reset you reach for between everything else.',
    photoKey: 'mint',
  },
  {
    id: 'wildberries',
    name: 'Wildberries',
    temp: 'cold',
    description: 'Deep forest-berry colour over ice — blackberry and wild strawberry, tart at the edges and sweet at the centre.',
    photoKey: 'wildberries',
  },
  {
    id: 'angels-kiss',
    name: "Angel's Kiss",
    temp: 'hot',
    description:
      'Apple and hibiscus laced with meringue drops, raisins, orange, rose, and warm baking spice — cardamom, clove, cinnamon.',
    photoKey: 'angels-kiss',
  },
  {
    id: 'strong-cranberry',
    name: 'Strong Cranberry',
    temp: 'hot',
    description: 'Tart cranberry leaned into apple, raisins, and hibiscus for a deep, ruby-red cup with real bite.',
    photoKey: 'strong-cranberry',
  },
  {
    id: '9-treasures',
    name: '9 Treasures of China',
    temp: 'hot',
    description:
      'Green, rare yellow, oolong, and white teas gathered with strawberry, pineapple, and sunflower blossoms — nine things in quiet balance.',
    photoKey: 'nine-treasures',
  },
  {
    id: 'mediterraneo',
    name: 'Mediterraneo',
    temp: 'hot',
    description:
      'Mountain tea with orange, lemongrass, nettle, lime and chamomile blossoms, and calendula — a hillside infusion in a cup.',
    photoKey: 'mediterraneo',
  },
  {
    id: 'oh-my-gold',
    name: 'Oh! My Gold!',
    temp: 'hot',
    description:
      'Black tea and Pu’Erh with gold-dusted chocolate shavings, strawberry, and sunflower — indulgent without tipping into dessert.',
    photoKey: 'oh-my-gold',
  },
  {
    id: 'rooibos-mango-papaya',
    name: 'Rooibos Mango Papaya',
    temp: 'hot',
    description:
      'Caffeine-free rooibos carrying mango, papaya, pineapple, blueberry, raisins, and rose petals — tropical and soft-edged.',
    photoKey: 'rooibos-mango-papaya',
  },
  {
    id: 'chamo-milo',
    name: 'Chamo-milo',
    temp: 'hot',
    description: 'A gentle herbal infusion of chamomile, apple, and cinnamon — the cup you make when the day is finally over.',
    photoKey: 'chamo-milo',
  },
  {
    id: 'matcha-ice-cream',
    name: 'Matcha Ice Cream',
    temp: 'hot',
    description:
      'Green tea and matcha folded through apple, date, coconut chips, almond, and buckwheat popcorn — playful, toasty, a little uncanny.',
    photoKey: 'matcha-ice-cream',
  },
]

export const michaelProducts: Product[] = [
  {
    id: 'cold-classic',
    name: 'Classic',
    temp: 'cold',
    description: 'The original drinking chocolate, served cold — deep cocoa poured over ice, smooth and unhurried.',
    photoKey: 'cold-classic',
  },
  {
    id: 'cold-white',
    name: 'White',
    temp: 'cold',
    description: 'Cold white chocolate with a creamy, vanilla-soft finish — dessert you can drink.',
    photoKey: 'cold-white',
  },
  {
    id: 'cold-strawberry',
    name: 'Strawberry',
    temp: 'cold',
    description: 'Chilled chocolate laced with ripe strawberry — bright, rounded, and quietly indulgent.',
    photoKey: 'cold-strawberry',
  },
  {
    id: 'cold-white-mango',
    name: 'White Mango',
    temp: 'cold',
    description: 'White chocolate meets tropical mango over ice — a cold cup with a sunlit edge.',
    photoKey: 'cold-white-mango',
  },
  {
    id: 'hot-classic',
    name: 'Classic',
    temp: 'hot',
    description: 'Thick, molten, and honest — the hot chocolate every other flavor is measured against.',
    photoKey: 'hot-classic',
  },
  {
    id: 'hot-white-butter',
    name: 'White Butter',
    temp: 'hot',
    description: 'Hot white chocolate turned buttery and rich — the most decadent cup on the pedestal.',
    photoKey: 'hot-white-butter',
  },
  {
    id: 'hot-hazelnut',
    name: 'Hazelnut',
    temp: 'hot',
    description: 'Roasted hazelnut folded into hot chocolate — warm, nutty, and endlessly comforting.',
    photoKey: 'hot-hazelnut',
  },
  {
    id: 'hot-caramel-salt',
    name: 'Caramel–Himalayan Salt',
    temp: 'hot',
    description: 'Molten caramel and a whisper of pink salt against deep cocoa — sweet held perfectly in check.',
    photoKey: 'hot-caramel',
  },
  {
    id: 'hot-bueno',
    name: 'Bueno',
    temp: 'hot',
    description: 'Hazelnut and wafer-crisp notes in a hot chocolate that tastes like your favorite treat, poured.',
    photoKey: 'hot-bueno',
  },
  {
    id: 'hot-strawberry',
    name: 'Strawberry',
    temp: 'hot',
    description: 'Warm chocolate brightened with strawberry — cozy and fruit-forward at once.',
    photoKey: 'hot-strawberry',
  },
]
