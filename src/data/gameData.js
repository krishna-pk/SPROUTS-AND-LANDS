import logoPng from "../assets/01 - Logo , Color Palette and Fonts/GAME_LOGO.png";
import logoWebp from "../assets/optimized/logo.webp";

import promo1Png from "../assets/02 - PROMO ARTWORK/Frame 1.png";
import promo2Png from "../assets/02 - PROMO ARTWORK/Frame 2.png";
import promo3Png from "../assets/02 - PROMO ARTWORK/Frame 3.png";
import promo4Png from "../assets/02 - PROMO ARTWORK/Frame 4.png";
import promo1Webp from "../assets/optimized/promo_1.webp";
import promo2Webp from "../assets/optimized/promo_2.webp";
import promo3Webp from "../assets/optimized/promo_3.webp";
import promo4Webp from "../assets/optimized/promo_4.webp";

import lilyFront from "../assets/03 - CHARACTERS/poses/lily_front.png";
import lilySide from "../assets/03 - CHARACTERS/poses/lily_side.png";
import lilyWalk from "../assets/03 - CHARACTERS/poses/lily_walk.png";

import bobFront from "../assets/03 - CHARACTERS/poses/bob_front.png";
import bobSide from "../assets/03 - CHARACTERS/poses/bob_side.png";
import bobWalk from "../assets/03 - CHARACTERS/poses/bob_walk.png";

import batFront from "../assets/03 - CHARACTERS/poses/bat_front.png";
import batSide from "../assets/03 - CHARACTERS/poses/bat_side.png";
import batWalk from "../assets/03 - CHARACTERS/poses/bat_walk.png";

import honeyFront from "../assets/03 - CHARACTERS/poses/honey_front.png";
import honeySide from "../assets/03 - CHARACTERS/poses/honey_side.png";
import honeyWalk from "../assets/03 - CHARACTERS/poses/honey_walk.png";

import twinkleFront from "../assets/03 - CHARACTERS/poses/twinkle_front.png";
import twinkleSide from "../assets/03 - CHARACTERS/poses/twinkle_side.png";
import twinkleWalk from "../assets/03 - CHARACTERS/poses/twinkle_walk.png";

import env1Png from "../assets/04 - ENVIRONMENTS/ENVIRONMENT_01.png";
import env2Png from "../assets/04 - ENVIRONMENTS/ENVIRONMENT_02.png";
import env3Png from "../assets/04 - ENVIRONMENTS/ENVIRONMENT_03.png";
import env4Png from "../assets/04 - ENVIRONMENTS/ENVIRONMENT_04.png";
import env1Webp from "../assets/optimized/env_1.webp";
import env2Webp from "../assets/optimized/env_2.webp";
import env3Webp from "../assets/optimized/env_3.webp";
import env4Webp from "../assets/optimized/env_4.webp";

import gameplay1Png from "../assets/05 - GAMEPLAY/GAMEPLAY_01.png";
import gameplay2Png from "../assets/05 - GAMEPLAY/GAMEPLAY_02.png";
import gameplay3Png from "../assets/05 - GAMEPLAY/GAMEPLAY_03.png";
import gameplay4Png from "../assets/05 - GAMEPLAY/GAMEPLAY_04.png";
import gameplay1Webp from "../assets/optimized/gameplay_1.webp";
import gameplay2Webp from "../assets/optimized/gameplay_2.webp";
import gameplay3Webp from "../assets/optimized/gameplay_3.webp";
import gameplay4Webp from "../assets/optimized/gameplay_4.webp";

export const GAME_LOGO = {
  webp: logoWebp,
  png: logoPng,
  alt: "Sprouts and Lands official game logo",
  width: 812,
  height: 730,
};

export const OFFICIAL_INFO = {
  title: "Sprouts and Lands",
  developer: "Mosslight Studio",
  genre: "Cozy Pixel-Art Adventure",
  releaseDate: "24 February 2027",
  releaseTime: "3:30 PM IST",
  releaseIso: "2027-02-24T15:30:00+05:30",
  platforms: ["Steam", "Epic Games Store"],
  price: "Free",
  gameMode: "Single Player",
  tagline: "Where tiny sprouts hold big magic across vibrant, ever-growing lands.",
};

export const PROMO_FRAMES = [
  {
    id: "sunset-garden",
    title: "Golden Hour Gardening",
    caption: "Tending glowing sprouts along lantern-lit meadow trails at dusk.",
    webp: promo1Webp,
    png: promo1Png,
    width: 1344,
    height: 756,
  },
  {
    id: "sprout-hill",
    title: "The Great Sprout Hill",
    caption: "Gathering around the ancient hilltop sprout beneath bright morning skies.",
    webp: promo2Webp,
    png: promo2Png,
    width: 1344,
    height: 756,
  },
  {
    id: "starry-canopy",
    title: "Starlit Canopy Gathering",
    caption: "Sharing quiet moments under the elder tree as fireflies drift past.",
    webp: promo3Webp,
    png: promo3Png,
    width: 1344,
    height: 756,
  },
  {
    id: "meadow-expedition",
    title: "Along the Winding Trail",
    caption: "Venturing together toward distant windmills and undiscovered valleys.",
    webp: promo4Webp,
    png: promo4Png,
    width: 1344,
    height: 756,
  },
];

export const CHARACTERS = [
  {
    id: "lily",
    name: "Lily",
    colorName: "Pink",
    title: "Gentle Sprout Caretaker",
    description:
      "Patient, warm-hearted, and always carrying her favorite copper watering can. Lily listens closely to every seedling's quiet hum and coaxes shy blossoms into full bloom.",
    specialty: "Seedling Nurturing & Hydration",
    favoritePlant: "Dewdrop Clover",
    accentHex: "#BD757E",
    bgTint: "#F9EAE9",
    badgeBg: "#F3D8C5",
    badgeText: "#713970",
    poses: {
      front: lilyFront,
      side: lilySide,
      walk: lilyWalk,
    },
    quotes: {
      greet: "A little morning dew and gentle patience can wake any sleeping seed.",
      water: "Drink up, little sprout! Your leaves are already shimmering.",
      walk: "Let us check the sunny ridge plots before the afternoon breeze arrives.",
    },
  },
  {
    id: "bob",
    name: "Bob",
    colorName: "Light Blue",
    title: "Curious Stream Explorer",
    description:
      "Cheerful and endlessly observant, Bob maps every winding creek, stone bridge, and mushroom hollow. Wherever rare seeds wash ashore, he is the first to spot them.",
    specialty: "Trail Mapping & Seed Foraging",
    favoritePlant: "Moon Bloom Bulb",
    accentHex: "#658CA1",
    bgTint: "#EAF3F6",
    badgeBg: "#CBE0DE",
    badgeText: "#4A588E",
    poses: {
      front: bobFront,
      side: bobSide,
      walk: bobWalk,
    },
    quotes: {
      greet: "I spotted sparkling pebbles near the brook! Shall we follow the bend?",
      water: "Fresh creek water keeps the clover roots cool and happy.",
      walk: "Every stepping stone leads somewhere wonderful if you take your time.",
    },
  },
  {
    id: "bat",
    name: "Bat",
    colorName: "Black",
    title: "Twilight Lantern Keeper",
    description:
      "Calm, thoughtful, and softly glowing in the dusk, Bat watches over the forest after sundown. He tends bioluminescent toadstools and guides friends through starry paths.",
    specialty: "Twilight Flora & Spore Gathering",
    favoritePlant: "Starlight Toadstool",
    accentHex: "#474A4B",
    bgTint: "#ECEEEF",
    badgeBg: "#DCE0D2",
    badgeText: "#353738",
    poses: {
      front: batFront,
      side: batSide,
      walk: batWalk,
    },
    quotes: {
      greet: "The evening air is calm tonight. Even the mushrooms are humming softly.",
      water: "Twilight sprouts love cool mist and a quiet lantern nearby.",
      walk: "Follow the warm glow along the fence; the night grove is peaceful.",
    },
  },
  {
    id: "honey",
    name: "Honey",
    colorName: "Yellow",
    title: "Sunlit Harvest Gardener",
    description:
      "Boundlessly enthusiastic with a wooden trowel always at hand, Honey turns sleepy dirt patches into thriving terrace gardens filled with golden Sun Sprouts.",
    specialty: "Soil Tilling & Terrace Planting",
    favoritePlant: "Sun Sprout",
    accentHex: "#D79E61",
    bgTint: "#FBF4E1",
    badgeBg: "#F7EBAA",
    badgeText: "#795E53",
    poses: {
      front: honeyFront,
      side: honeySide,
      walk: honeyWalk,
    },
    quotes: {
      greet: "Ready to dig, plant, and watch the whole hillside turn green?",
      water: "Sunlight plus fresh water equals the brightest golden sprouts!",
      walk: "Come see the terrace beds near the windmill—three new shoots popped up!",
    },
  },
  {
    id: "twinkle",
    name: "Twinkle",
    colorName: "Rainbow",
    title: "Prism Sprout Guide",
    description:
      "Radiant, playful, and attuned to the forest's hidden magic, Twinkle brings all five companions together. Their lantern awakens ancient roots and brings quiet lands back to life.",
    specialty: "Meadow Harmony & Ancient Magic",
    favoritePlant: "Prism Seedling",
    accentHex: "#766DAA",
    bgTint: "#F3EEF8",
    badgeBg: "#EBD6E0",
    badgeText: "#504086",
    poses: {
      front: twinkleFront,
      side: twinkleSide,
      walk: twinkleWalk,
    },
    quotes: {
      greet: "Every color in our little crew helps the meadow sing a brighter song.",
      water: "Look! Rainbow mist is curling around the leaves—magic is taking root.",
      walk: "Together we can bring life back to every quiet valley on the map!",
    },
  },
];

export const KEY_FEATURES = [
  {
    id: "whimsical-world",
    title: "Whimsical Pixel World",
    description:
      "Wander through hand-crafted pixel landscapes filled with rolling hills, winding paths, leafy trees, mushrooms and beautiful natural lighting, from bright mornings to starry twilights.",
    iconKey: "sun",
    tag: "Hand-Crafted Vistas",
    artwork: promo1Webp,
    artworkFallback: promo1Png,
  },
  {
    id: "companion-cast",
    title: "Charming Companion Cast",
    description:
      "Meet five distinct characters, each bringing their own lively charm to every outing and discovery.",
    iconKey: "users",
    tag: "Five Distinct Friends",
    artwork: promo3Webp,
    artworkFallback: promo3Png,
  },
  {
    id: "grow-nurture",
    title: "Grow & Nurture",
    description:
      "Plant, water and care for sprouting flora as tiny shoots blossom into lush groves and lively scenery.",
    iconKey: "sprout",
    tag: "Tactile Cultivation",
    artwork: promo2Webp,
    artworkFallback: promo2Png,
  },
  {
    id: "relaxed-exploration",
    title: "Relaxed Exploration",
    description:
      "Explore peaceful valleys, streams and open trails at your own pace, discovering the little wonders hidden throughout the world.",
    iconKey: "compass",
    tag: "Unrushed Pace",
    artwork: promo4Webp,
    artworkFallback: promo4Png,
  },
];

export const ENVIRONMENTS = [
  {
    id: "sunlit-hills",
    name: "Sunlit Lantern Meadow",
    atmosphere: "Bright Morning",
    biome: "Rolling Hills & Brook",
    description:
      "An airy hillside sanctuary framed by a crystal-clear stream, wooden fences, and an ancient oak hung with brass lanterns. Wild sprouts and spotted toadstools dot the banks.",
    highlights: ["Ancient Lantern Oak", "Pebble Stream", "Dandelion Breeze"],
    webp: env1Webp,
    png: env1Png,
    width: 1344,
    height: 756,
  },
  {
    id: "twilight-grove",
    name: "Twilight Canopy Grove",
    atmosphere: "Starlit Dusk",
    biome: "Enchanted Garden Hollow",
    description:
      "Nestled beneath suspended rope bridges and glowing tree lanterns, terraced plots shimmer with emerald sprouts while bioluminescent mushrooms illuminate the stepping stones.",
    highlights: ["Canopy Rope Bridges", "Glowing Toadstools", "Moonlit Plots"],
    webp: env2Webp,
    png: env2Png,
    width: 1344,
    height: 756,
  },
  {
    id: "windmill-terraces",
    name: "Windmill Terrace Valley",
    atmosphere: "Midday Breeze",
    biome: "Pastoral Farmlands",
    description:
      "Sun-warmed garden beds curve beside stone retaining walls and twin waterwheels, leading up a gentle dirt road toward timber windmills turning against distant misty peaks.",
    highlights: ["Twin Waterwheels", "Hillside Windmill", "Terraced Crops"],
    webp: env3Webp,
    png: env3Png,
    width: 1344,
    height: 756,
  },
  {
    id: "willow-lake",
    name: "Moonlit Willow Cove",
    atmosphere: "Crescent Twilight",
    biome: "Lakeside Sanctuary",
    description:
      "Mirror-still water reflects rose-gold twilight clouds, a cascading cliffside waterfall, and a weeping willow draped in warm lanterns beside a weathered wooden dock and rowboat.",
    highlights: ["Weeping Willow Pier", "Cliffside Waterfall", "Firefly Cove"],
    webp: env4Webp,
    png: env4Png,
    width: 1344,
    height: 756,
  },
];

export const GAMEPLAY_SHOTS = [
  {
    id: "gameplay-1",
    title: "Daily Meadow Quests & Watering",
    subtitle: "Gentle Garden Care",
    description:
      "Join Lily and Bob along sunlit garden plots. Complete cozy daily quests like Sprout 3 Seedlings, water thirsty shoots, and watch hearts rise from thriving plants.",
    highlights: ["Tap-to-water plots", "Companion outings", "Quest journal tracking"],
    webp: gameplay1Webp,
    png: gameplay1Png,
    width: 756,
    height: 1344,
  },
  {
    id: "gameplay-2",
    title: "Seed Selection & Rarity Cultivation",
    subtitle: "Sun Sprouts & Moon Blooms",
    description:
      "Browse your satchel with Honey and Bat to plant Green Sprouts, Rare Sun Sprouts, or Epic Moon Blooms across neatly tilled garden beds.",
    highlights: ["Common to Epic seeds", "Growth timer previews", "Toolbelt switching"],
    webp: gameplay2Webp,
    png: gameplay2Png,
    width: 756,
    height: 1344,
  },
  {
    id: "gameplay-3",
    title: "Twilight Gathering & Star Spores",
    subtitle: "Evening Forest Magic",
    description:
      "Venture out at dusk with Twinkle and Bat during special Twilight Gathering events. Illuminate giant luminous sprouts with your lantern and harvest Star Spores together.",
    highlights: ["Lantern glow mechanic", "Star spore harvesting", "Evening mini quests"],
    webp: gameplay3Webp,
    png: gameplay3Png,
    width: 756,
    height: 1344,
  },
  {
    id: "gameplay-4",
    title: "Land Expansion & Cozy Construction",
    subtitle: "Build Your Sanctuary",
    description:
      "Unlock fresh meadow parcels and place glass Sprout Nurseries, stone paths, garden wells, and wooden benches to shape a living village for your companions.",
    highlights: ["Grid-based decorating", "Sprout Nursery builds", "Unlockable land tiles"],
    webp: gameplay4Webp,
    png: gameplay4Png,
    width: 756,
    height: 1344,
  },
];
