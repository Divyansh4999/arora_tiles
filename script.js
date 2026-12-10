// ==========================================
// 1. HOME PAGE DATA (index.html)
//    inStock: true  -> visible ("card")
//    inStock: false -> hidden  ("card old")
// ==========================================

const featuredTiles = [
  { image: "images/orange-line-balcony.webp", alt: "Orange line balcony featured tile", inStock: true }
];

const frontTiles = [
  { image: "images/orange-line-house.webp", alt: "Orange line front house tile", inStock: true },
  { image: "images/orange-line-balcony.webp", alt: "Orange line front balcony tile", inStock: true },
  { image: "images/brown-stone-house.webp", alt: "Brown stone front house tile", inStock: true },
  { image: "images/brown-stone-balcony.webp", alt: "Brown stone front balcony tile", inStock: true },
  { image: "images/creame-diamond-house.webp", alt: "Cream diamond front house tile", inStock: true },
  { image: "images/creame-diamond-balcony.webp", alt: "Cream diamond front balcony tile", inStock: true }
];

const bathroomTiles = [
  { image: "images/glass-green.webp", alt: "Glass Green Tile", inStock: false },
  { image: "images/glossy-green-bathroom.webp", alt: "Glossy green bathroom tile", inStock: true },
  { image: "images/3D-blue.webp", alt: "3D Blue Tile", inStock: true },
  { image: "images/3D-bathroom.webp", alt: "3D bathroom tile design", inStock: true },
  { image: "images/swimming-pool-bathroom.webp", alt: "Swimming pool style bathroom tile", inStock: true },
  { image: "images/beads-green-marble-bathroom.webp", alt: "Beads green marble bathroom tile", inStock: true },
  { image: "images/pink-bathroom.webp", alt: "Pink bathroom tile", inStock: true },
  { image: "images/criss-cross-flower.webp", alt: "Criss-cross flower bathroom tile", inStock: true },
  { image: "images/circle-blue-white-bathroom.webp", alt: "Circle blue and white bathroom tile", inStock: true },
  { image: "images/Blue-green-bathroom-design-blue-check-floor.webp", alt: "Blue Green Tile with check blue on the floor", inStock: false },
  { image: "images/floral-antigreen.webp", alt: "Flowers with an antigreen floor", inStock: false },
  { image: "images/allblue-white.webp", alt: "Blue and white floor with a classic blue shade check design", inStock: false },
  { image: "images/brown-stone-bathroom.webp", alt: "Brown stone bathroom tile", inStock: false },
  { image: "images/creame-diamond.webp", alt: "Cream diamond bathroom tile", inStock: true },
  { image: "images/single-line-flower.webp", alt: "Single line flower bathroom tile", inStock: true },
  { image: "images/orange-lines-bathroom.webp", alt: "Orange lines bathroom tile", inStock: false },
  { image: "images/blue-white-combo.webp", alt: "Blue and white combo design for your bathroom", inStock: false },
  { image: "images/block-blue-white.webp", alt: "Block blue and white pattern bathroom tile", inStock: false },
  { image: "images/greystone-charcoal-floor.webp", alt: "Greystone with a charcoal floor design", inStock: false },
  { image: "images/green-white-combo.webp", alt: "Green and white combo design", inStock: false },
  { image: "images/greenline-whitefloor.webp", alt: "Greenline combo with a white floor", inStock: false },
  { image: "images/purple-flower-combo.webp", alt: "Purple Flower Combo Tile", inStock: false },
  { image: "images/hybrid-green.webp", alt: "Hybrid green bathroom tile", inStock: false },
  { image: "images/green-white-lines.webp", alt: "Green and white lines bathroom tile", inStock: true },
  { image: "images/blue-bubble-white.webp", alt: "Blue bubble white bathroom tile", inStock: true },
  { image: "images/blue-cream-mix.webp", alt: "Blue and cream mix bathroom tile", inStock: false },
  { image: "images/brown-cream-mix.webp", alt: "Brown and cream mix bathroom tile", inStock: true },
  { image: "images/grey-stone-lines.webp", alt: "Grey stone lines bathroom tile", inStock: false },
  { image: "images/green-square.webp", alt: "Green squares with a white combo", inStock: false }
];

const kitchenTiles = [
  { image: "images/brown-cup.webp", alt: "Brown cup kitchen tile", inStock: false },
  { image: "images/fruits-brown-kitchen.webp", alt: "Fruits brown kitchen tile", inStock: false },
  { image: "images/pink-kitchen.webp", alt: "Pink kitchen tile", inStock: true },
  { image: "images/kitchen-green-lava.webp", alt: "Green lava kitchen wall tile", inStock: false },
  { image: "images/green-white-kitchen.webp", alt: "Green and white kitchen wall tile", inStock: true },
  { image: "images/peach-wall.webp", alt: "Peach kitchen wall tile", inStock: true },
  { image: "images/brown-biscuit-sprinkled-whitefloor.webp", alt: "Brown themed combination tile with a white sprinkled floor", inStock: true },
  { image: "images/kitchen-white-with-kettle.webp", alt: "White kitchen tile with cup kettle design", inStock: true },
  { image: "images/light-brown-greyfloor.webp", alt: "Light brown wall and grey floor combination", inStock: true }
];

const livingRoomTiles = [
  { image: "images/blue-golden-whitefloor.webp", alt: "Blue golden white floor", inStock: false },
  { image: "images/colourful-leaf.webp", alt: "Colourful leaf living room tile", inStock: true },
  { image: "images/autumn-leaf.webp", alt: "Autumn leaf living room tile", inStock: false },
  { image: "images/Seagreen-floral-livingroom.webp", alt: "Seagreen floral - White double charged", inStock: false },
  { image: "images/stone-grey-lava.webp", alt: "Grey stone with double charged lava design on the floor", inStock: false },
  { image: "images/3D-hall.webp", alt: "3D hall tile design", inStock: true },
  { image: "images/black-white-wall.webp", alt: "Black and white wall combination", inStock: true },
  { image: "images/brown-hall-combo.webp", alt: "Brown hall combo tile", inStock: true },
  { image: "images/circle-blue-white-hall.webp", alt: "Circle blue and white hall tile", inStock: true },
  { image: "images/seagreen-stone-greenfloor-.webp", alt: "Green stone pattern with flower green floor", inStock: false },
  { image: "images/black-charcoal-ashgrey.webp", alt: "Charcoal shade with an ashgrey floor", inStock: true },
  { image: "images/sparking-green-whit-greenfloor.webp", alt: "Sparkling green themed room tile", inStock: false },
  { image: "images/sprinkledgrey-darkcharcoal.webp", alt: "Sprinkled grey with a dark charcoal floor", inStock: true }
];

const mandirTiles = [
  { image: "images/mandir-special-woodenfloortile.webp", alt: "Mandir tile special with a wooden floor pattern", inStock: true }
];

// ==========================================
// 2. FLOOR PAGE DATA (floor.html)
// ==========================================

const specialTextureTiles = [
  { image: "images/mixed-grey-pic.webp", alt: "Classy textured mixed grey living room floor tile", inStock: false },
  { image: "images/mix-grey.webp", alt: "Textured mixed grey floor tile", inStock: false },
  { image: "images/Revlon-parking-tile.webp", alt: "Revlon parking textured floor tile", inStock: true },
  { image: "images/floral-green.webp", alt: "Lively floral green floor tile", inStock: false },
  { image: "images/charcoal-crimsom.webp", alt: "Charcoal with a crimson touch floor tile", inStock: true }
];

const largeTiles = [
  { image: "images/grey-4-2.webp", alt: "Grey 4x2 floor tile", inStock: true },
  { image: "images/white-glossy-slab.webp", alt: "White glossy 4x2 slab floor tile", inStock: true }
];

const mattTiles = [
  { image: "images/wooden-mat-pic.webp", alt: "Clear wooden matt floor tile", inStock: true },
  { image: "images/wooden-mat.webp", alt: "Sheer wooden look matt floor tile", inStock: false },
  { image: "images/brown-white-floor.webp", alt: "Sheer wooden brown-white floor tile", inStock: false },
  { image: "images/glacia.webp", alt: "Glacia matt finish floor tile", inStock: false },
  { image: "images/grey-stone.webp", alt: "Grey stone marble texture matt floor tile", inStock: false },
  { image: "images/sprinkled-white.webp", alt: "Sprinkled white matt floor tile", inStock: false },
  { image: "images/11341.webp", alt: "11341 matt finish floor tile", inStock: true },
  { image: "images/techno-wood.webp", alt: "Techno wood matt floor tile", inStock: true },
  { image: "images/white-sugar.webp", alt: "White sugar matt finish floor tile", inStock: true },
  { image: "images/wooden-punch-matt.webp", alt: "Wooden punch matt floor tile", inStock: false },
  { image: "images/armani-brown.webp", alt: "Armani brown wooden look matt floor tile", inStock: true },
  { image: "images/denim-brown.webp", alt: "Denim brown wooden look matt floor tile", inStock: true },
  { image: "images/orio-brown.webp", alt: "Orio brown matt floor tile", inStock: true },
  { image: "images/orbit-brown.webp", alt: "Orbit brown matt floor tile", inStock: true },
  { image: "images/perla-wood.webp", alt: "Perla wood matt floor tile", inStock: true }
];

const doubleChargedTiles = [
  { image: "images/white.webp", alt: "Glossy white double-charged floor tile", inStock: true },
  { image: "images/lemon-bronze-dc.webp", alt: "Glossy lemon-bronze double-charged floor tile", inStock: true },
  { image: "images/magic-peach-dc.webp", alt: "Glossy magic-peach double-charged floor tile", inStock: true },
  { image: "images/Royal-black-dc.webp", alt: "Glossy royal-black double-charged floor tile", inStock: true },
  { image: "images/Tropiz-slate-dc.webp", alt: "Glossy Tropiz slate double-charged floor tile", inStock: true },
  { image: "images/lemon-greaystone.webp", alt: "Glossy lemon greystone double-charged floor tile", inStock: true },
  { image: "images/jet-black.webp", alt: "Glossy jet-black double-charged floor tile", inStock: false },
  { image: "images/silver-gold-dc.webp", alt: "Silver gold double-charged floor tile", inStock: false },
  { image: "images/silver-ash.webp", alt: "Glossy silver-ash double-charged floor tile", inStock: true },
  { image: "images/silver-dove-dc.webp", alt: "Silver dove double-charged floor tile", inStock: false },
  { image: "images/silver-lava.webp", alt: "Glossy silver-lava double-charged floor tile", inStock: true }
];

// ==========================================
// 3. THE ENGINE (Reusable function)
// ==========================================
function renderSection(containerId, tilesArray) {
  const grid = document.getElementById(containerId);
  if (!grid) return;

  grid.innerHTML = tilesArray.map((tile) => {
    const stockClass = tile.inStock ? "" : "old";

    return `
      <a class="card ${stockClass}" href="${tile.image}">
        <img src="${tile.image}" alt="${tile.alt}" loading="lazy" />
      </a>
    `;
  }).join("");
}

// ==========================================
// 4. RENDER ALL SECTIONS (Both pages)
// ==========================================

// Home page (index.html)
renderSection("featured-cards", featuredTiles);
renderSection("front-cards", frontTiles);
renderSection("bathroom-cards", bathroomTiles);
renderSection("kitchen-cards", kitchenTiles);
renderSection("living-room-cards", livingRoomTiles);
renderSection("mandir-cards", mandirTiles);

// Floor page (floor.html)
renderSection("special-cards", specialTextureTiles);
renderSection("large-cards", largeTiles);
renderSection("matt-cards", mattTiles);
renderSection("double-charged-cards", doubleChargedTiles);