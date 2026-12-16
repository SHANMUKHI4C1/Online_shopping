export type DepartmentId = 'packs' | 'desk' | 'tech' | 'drinkware';
export type MaterialId = 'canvas' | 'aluminum' | 'felt' | 'ripstop' | 'steel';
export type PriceRangeId = 'all' | 'under-75' | '75-125' | 'over-125';
export type SortMode = 'featured' | 'price-asc' | 'price-desc';

export interface Product {
  id: string;
  name: string;
  materialLabel: string;
  department: DepartmentId;
  departmentLabel: string;
  material: MaterialId;
  price: number;
  stockStatus: 'in' | 'low';
  stockLabel: string;
  keywords: string;
  imageUrl: string;
  imageAlt: string;
  description: string;
  dimensions: string;
  weight: string;
  origin: string;
  careNote: string;
  featuredDrop?: boolean;
}

export interface DepartmentInfo {
  id: DepartmentId;
  name: string;
  description: string;
  count: number;
  highlightMaterial: string;
}

export interface FieldGuide {
  id: string;
  title: string;
  category: string;
  readTime: string;
  summary: string;
  sections: { heading: string; body: string }[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'field-rucksack-24l',
    name: 'Field Rucksack 24L',
    materialLabel: '18oz Waxed Canvas',
    department: 'packs',
    departmentLabel: 'Carry Packs',
    material: 'canvas',
    price: 185,
    stockStatus: 'in',
    stockLabel: 'In stock',
    keywords: 'field rucksack 24l waxed canvas backpack forest green carry packs',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDdCiewdq-YiKnBqaq8K0H4sBSKCpU4BPI6I1IPZnfKXezumPRVgsafPWtvHLA3QTkSJlyHPeJjgsbYWfbQ-IsO3deMn4olH4o_3AIzMfkrCqZ-WntZEzRCA3NzvsmPEK7x0xPjmayDIdV2eC8hUqoKeG5IBdloK3CwvgRYm96HMLGhpdm5-UZL3US53hmWqenCQExECML6vLTGnqgoIxekY3eS58Sm96tgL9R8VXcE6niVDJsOj4CZt5pP',
    imageAlt: 'Field Rucksack 24L in forest-green waxed canvas',
    description:
      'Built for wet Pacific Northwest commutes and multi-day studio travel. Cut from dry-finish 18oz Martexin waxed twill with an elevated 16-inch suspended laptop sleeve and vegetable-tanned bridle straps.',
    dimensions: '48 × 30 × 17 cm (24L)',
    weight: '1,120 g',
    origin: 'Sewn in Portland, Oregon',
    careNote: 'Brush off dry grit with cold water and re-wax high-wear seams annually.',
    featuredDrop: true,
  },
  {
    id: 'anodized-desk-tray',
    name: 'Anodized Desk Tray',
    materialLabel: '6061 Aluminum & Cork',
    department: 'desk',
    departmentLabel: 'Desk & Studio',
    material: 'aluminum',
    price: 64,
    stockStatus: 'in',
    stockLabel: 'In stock',
    keywords: 'anodized desk tray 6061 aluminum cork catchall studio organizer',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCLXpSfr2AVUrbVSPa3My6zpEDZip3E8B2DBJwgsujFPtJVlNAsBEitM4whXdYFqa0GE4iWaHgfT-z8gpCIAh27Q0_CCQzgObb6jlPjkIgiHJK-NBjjklJ_ZnodxixHH9TB8yuTD8GgmHPtYYZ_GOKtgHP9TPE_Zeq8F8WXJJUrnbEGOp-GG1np_h-ZK8_6sPeOK9xiyBA2Pab0KeA_dl6RdAoIeHXOURRL9JXdYFnvj_t9frX0nfEH7vjleg',
    imageAlt: 'Matte anodized dark-green aluminum desk tray with cork inlay',
    description:
      'CNC-milled from a single billet of aerospace-grade 6061 aluminum, bead-blasted and Type-II anodized in deep forest green. Fitted with a replaceable 3mm high-density Portuguese cork bed to silence keys, pens, and watches.',
    dimensions: '24 × 13 × 1.8 cm',
    weight: '430 g',
    origin: 'Machined in Oregon',
    careNote: 'Wipe anodized shell with a damp microfiber cloth; avoid abrasive polishes.',
  },
  {
    id: 'merino-sleeve-14',
    name: 'Merino Sleeve 14"',
    materialLabel: '3mm German Felt',
    department: 'tech',
    departmentLabel: 'Tech Sleeves',
    material: 'felt',
    price: 78,
    stockStatus: 'low',
    stockLabel: '4 left',
    keywords: 'merino sleeve 14 german felt laptop charcoal wool tech sleeves',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBi-5y702yWAG6PO0fRdn_XeZCbEy-nnVf56tJmnJ6PiVdnejIjbhQTDL4VEQu9jmGvHEVWTri5Ttz1ieEidbIc4WaUY-bAUtfuGpHb4OYd4_gddScB03J6HhxhAsWlqhWCH6VhEb96y7VuMnatrcIwyTQLwkSiAFNxFM60SFG_ncyp1rIwAsiB-MI9UITQQ8y_5RGjCn0tOuOZNSweArDqu1ecRguSfvd-pPgweUYNSlkpXlTzU-WduTVUw6R1PQI',
    imageAlt: 'Heather charcoal merino wool felt laptop sleeve',
    description:
      'Dense 3mm virgin German merino wool felt naturally cushions 14-inch laptops against knocks while shedding moisture and static. Finished with a recessed magnetic flap and secondary document pocket.',
    dimensions: '34 × 24.5 × 1.2 cm',
    weight: '245 g',
    origin: 'Felt milled in Germany, finished in Portland',
    careNote: 'Spot clean with mild wool soap; air dry flat away from direct heat.',
    featuredDrop: true,
  },
  {
    id: 'transit-crossbody-sling',
    name: 'Transit Crossbody Sling',
    materialLabel: 'Recycled Ripstop 4L',
    department: 'packs',
    departmentLabel: 'Carry Packs',
    material: 'ripstop',
    price: 92,
    stockStatus: 'in',
    stockLabel: 'In stock',
    keywords: 'transit crossbody sling recycled ripstop 4l olive green carry packs',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDWTUtLm3Jpt1imwrpNdYcP8XvRCsWlTGHGfGUO2rSWw36sCM_VeLJKP09p5Pu7xa-1uNiKblweumFU2hJeVl6CF8XnxQufnRwpV4fVHY_aIC3ok_KqF919Af9SnAMTTZtdru-6jWPfFGcfBLVnCkqWlPqTKQX0uFm_-n3HcVee-LWOfnDE1hGk2e9dYsZueIfhdZKTd16I3MgXawIclnrJxEQIbfTNMN_xIajGgzY12iwsAcGHlONOMqdR',
    imageAlt: 'Compact olive-green ripstop crossbody sling bag',
    description:
      'Featherweight 4-liter daily carry constructed from 210D recycled carbonate-coated ripstop nylon. Features a quick-release aluminum cam buckle, weather-sealed YKK AquaGuard main zip, and internal key tether.',
    dimensions: '29 × 16 × 9 cm (4L)',
    weight: '310 g',
    origin: 'Portland Studio Design',
    careNote: 'Rinse with lukewarm water and mild soap; hang dry.',
    featuredDrop: true,
  },
  {
    id: 'studio-insulated-tumbler',
    name: 'Studio Insulated Tumbler',
    materialLabel: 'Double-Wall Steel 12oz',
    department: 'drinkware',
    departmentLabel: 'Drinkware',
    material: 'steel',
    price: 38,
    stockStatus: 'in',
    stockLabel: 'In stock',
    keywords: 'studio insulated tumbler double-wall steel 12oz forest green drinkware',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDkMM6bNTGOe4GjXdWFTWlt5KIfd34AjMZjQ7woEEWOmUDDkg9Uho3fkomK7xBZUFIJMoToWqetNzMvI2fLraAY3iSHb1qEbkKCJu0ornMGguUgaoEK0L5wCW3l1DY6vuiDm3iVjAcT52sfJMG6SPxZXKaCOk67XcLTIES8PDxHuXgWVlDJ7ntzV0oViW3XqzKnSkEGUj6FiWrSJwc74uxQx9HFUVyQFywO3lR-KUCvi5s61wFOeFFvClSUudn0kPNE',
    imageAlt: 'Matte forest-green insulated stainless steel travel tumbler',
    description:
      '18/8 kitchen-grade stainless steel vacuum tumbler coated in textured forest-green powder finish. Sized for espresso machines and bike bottle cages, keeping pour-overs hot for 6 hours without metallic aftertaste.',
    dimensions: '15.2 × 7.6 cm (12oz / 355ml)',
    weight: '260 g',
    origin: 'Designed in Portland, Oregon',
    careNote: 'Hand wash matte powder coat; lid is top-rack dishwasher safe.',
  },
  {
    id: 'modular-cable-pouch',
    name: 'Modular Cable Pouch',
    materialLabel: 'Waxed Canvas & Mesh',
    department: 'desk',
    departmentLabel: 'Desk & Studio',
    material: 'canvas',
    price: 46,
    stockStatus: 'in',
    stockLabel: 'In stock',
    keywords: 'modular cable pouch waxed canvas mesh organizer sand beige desk studio',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCqskteGB_G0Dz4craknu5j68SSc8Na_w75utxeX6EO6FM_mr5j4x5M0Jw3i3LPmFc-wzpy7SNPMJl2wGLASkUmwv_4oCxZFr91p_yyzq3Xe_OM_2pe0E9JY1TKDj3TkDvCRO-crOQziFIyPgFe_G3S2IZkfLTsj9Q73pFyT6IbgrxB0Am-5hyJGl7qdVNg-23XetfFJiKiBs5xlAk_oyj5EjnVCnOh7p4NAhfEUaLFWTbTYPE6z3hKw81quTIv',
    imageAlt: 'Structured sand-beige waxed canvas tech organizer pouch',
    description:
      'Stand-up clamshell organizer sewn from field-tan waxed canvas with high-visibility breathable nylon mesh pockets, elastic SD card loops, and a center divider sized for GaN chargers and coiled USB-C leads.',
    dimensions: '22 × 13 × 7 cm',
    weight: '175 g',
    origin: 'Sewn in Portland, Oregon',
    careNote: 'Wipe interior mesh with damp cloth; spot clean canvas exterior.',
  },
];

export const DEPARTMENTS: DepartmentInfo[] = [
  {
    id: 'packs',
    name: 'Carry Packs',
    description: 'Weatherproof rucksacks and agile slings built for daily transit.',
    count: 2,
    highlightMaterial: '18oz Waxed Canvas & Ripstop',
  },
  {
    id: 'desk',
    name: 'Desk & Studio',
    description: 'Precision-milled trays and structured pouches for uncluttered workbenches.',
    count: 2,
    highlightMaterial: '6061 Aluminum & Cork',
  },
  {
    id: 'tech',
    name: 'Tech Sleeves',
    description: 'Shock-absorbing merino felt protection tailored for modern laptops.',
    count: 1,
    highlightMaterial: '3mm German Merino Felt',
  },
  {
    id: 'drinkware',
    name: 'Drinkware',
    description: 'Double-wall insulated steel vessels calibrated for studio and trail.',
    count: 1,
    highlightMaterial: '18/8 Powder-Coated Steel',
  },
];

export const MATERIALS_FILTER: { id: Exclude<MaterialId, 'steel'>; label: string }[] = [
  { id: 'canvas', label: 'Waxed Canvas' },
  { id: 'aluminum', label: '6061 Aluminum' },
  { id: 'felt', label: 'German Merino Felt' },
  { id: 'ripstop', label: 'Recycled Ripstop' },
];

export const PRICE_RANGES: { id: PriceRangeId; label: string }[] = [
  { id: 'all', label: 'Any price' },
  { id: 'under-75', label: 'Under $75' },
  { id: '75-125', label: '$75 – $125' },
  { id: 'over-125', label: 'Over $125' },
];

export const FIELD_GUIDES: FieldGuide[] = [
  {
    id: 'waxed-canvas-care',
    title: 'How 18oz Martexin Waxed Canvas Ages Over Five Years',
    category: 'Material Care',
    readTime: '4 min read',
    summary:
      'Why dry-finish waxed cotton develops crisp patina lines without transferring oil to your jacket—and how to refresh high-friction seams.',
    sections: [
      {
        heading: 'Breaking in the weave',
        body: 'Unlike synthetic coatings that delaminate after several wet seasons, tightly woven 18oz army duck cotton impregnated with food-grade wax fibers flexes with use. Creases lighten slightly along fold lines, mapping your daily commute.',
      },
      {
        heading: 'Routine cleaning & re-proofing',
        body: 'Never machine wash or use detergent on waxed canvas. Allow mud to dry completely, brush gently with stiff horsehair, and sponge with cold water. After 18–24 months of heavy rain, warm a beeswax bar with a hairdryer along shoulder seams.',
      },
    ],
  },
  {
    id: 'aluminum-and-cork',
    title: 'Machining 6061 Aluminum & Portuguese Cork for Quiet Desks',
    category: 'Studio Craft',
    readTime: '3 min read',
    summary:
      'Inside the tolerances, bead-blasted Type-II anodization, and acoustic dampening behind our Anodized Desk Tray.',
    sections: [
      {
        heading: 'From solid billet to matte tray',
        body: 'Each tray starts as a solid plate of 6061-T6 aluminum. After 3-axis milling creates the gentle internal chamfer, parts are glass-bead blasted for a low-glare matte grain before deep forest-green anodization seals the surface.',
      },
      {
        heading: 'Acoustic cork inlay',
        body: 'Metal-on-metal clatter ruins morning focus. A friction-fit 3mm high-density cork base absorbs the impact of keys, brass pens, and mechanical watches while remaining effortless to lift and dust.',
      },
    ],
  },
  {
    id: 'packing-24l-kit',
    title: 'Packing a 24L Carry Kit for 48 Hours on the Road',
    category: 'Field Notes',
    readTime: '5 min read',
    summary:
      'A modular load-out pairing the Field Rucksack 24L with our Merino Sleeve 14" and Modular Cable Pouch for overhead-free travel.',
    sections: [
      {
        heading: 'Zone your weight vertically',
        body: 'Place your 14-inch laptop inside the Merino Sleeve against the back panel first, keeping the heaviest flat object closest to your spine. Tuck the Modular Cable Pouch upright in the upper third so chargers stay reachable at security.',
      },
      {
        heading: 'Keep quick-draw items in the sling',
        body: 'Pair the 24L rucksack with the 4L Transit Crossbody Sling for boarding passes, film camera, and Studio Tumbler—letting the main pack stay overhead or at the hotel while you explore.',
      },
    ],
  },
];
