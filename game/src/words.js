// The word list, written for this game: common English words in three
// length tiers, each with a one-word category hint so a skeleton is always
// solvable. Every word holds at least one vowel; none relies on Y as a vowel.
import { VOWELS } from './config.js';

// Tier 0: 4-5 letters, rounds 1-3.
export const TIER_0 = [
  { w: 'APPLE', c: 'FRUIT' }, { w: 'BREAD', c: 'FOOD' }, { w: 'CHAIR', c: 'HOME' },
  { w: 'DANCE', c: 'MOVE' }, { w: 'EAGLE', c: 'BIRD' }, { w: 'FLAME', c: 'FIRE' },
  { w: 'GRAPE', c: 'FRUIT' }, { w: 'HEART', c: 'BODY' }, { w: 'IVORY', c: 'COLOUR' },
  { w: 'JUICE', c: 'DRINK' }, { w: 'KITE', c: 'TOY' }, { w: 'LEMON', c: 'FRUIT' },
  { w: 'MUSIC', c: 'SOUND' }, { w: 'NIGHT', c: 'TIME' }, { w: 'OCEAN', c: 'WATER' },
  { w: 'PIANO', c: 'MUSIC' }, { w: 'QUEEN', c: 'ROYAL' }, { w: 'RIVER', c: 'WATER' },
  { w: 'STONE', c: 'ROCK' }, { w: 'TIGER', c: 'ANIMAL' }, { w: 'UNCLE', c: 'FAMILY' },
  { w: 'VIDEO', c: 'SCREEN' }, { w: 'WATER', c: 'DRINK' }, { w: 'YOUTH', c: 'AGE' },
  { w: 'ZEBRA', c: 'ANIMAL' }, { w: 'BEACH', c: 'PLACE' }, { w: 'CLOUD', c: 'SKY' },
  { w: 'DREAM', c: 'SLEEP' }, { w: 'EARTH', c: 'PLANET' }, { w: 'FROST', c: 'COLD' },
  { w: 'GHOST', c: 'SPOOKY' }, { w: 'HOUSE', c: 'HOME' }, { w: 'LIGHT', c: 'BRIGHT' },
  { w: 'MOUSE', c: 'ANIMAL' }, { w: 'NORTH', c: 'DIRECTION' }, { w: 'PIZZA', c: 'FOOD' },
  { w: 'QUILT', c: 'BED' }, { w: 'ROBOT', c: 'MACHINE' }, { w: 'SNAKE', c: 'ANIMAL' },
  { w: 'TRAIN', c: 'TRAVEL' },
];

// Tier 1: 6-7 letters, rounds 4-7.
export const TIER_1 = [
  { w: 'BANANA', c: 'FRUIT' }, { w: 'CASTLE', c: 'BUILDING' }, { w: 'DOLPHIN', c: 'SEA ANIMAL' },
  { w: 'ENGINE', c: 'MACHINE' }, { w: 'FOREST', c: 'TREES' }, { w: 'GUITAR', c: 'MUSIC' },
  { w: 'HARBOUR', c: 'SEA' }, { w: 'ISLAND', c: 'LAND' }, { w: 'JUNGLE', c: 'WILD' },
  { w: 'KITTEN', c: 'PET' }, { w: 'LANTERN', c: 'LIGHT' }, { w: 'MAGNET', c: 'SCIENCE' },
  { w: 'NUGGET', c: 'FOOD' }, { w: 'ORANGE', c: 'FRUIT' }, { w: 'PENGUIN', c: 'BIRD' },
  { w: 'PUZZLE', c: 'GAME' }, { w: 'ROCKET', c: 'SPACE' }, { w: 'SADDLE', c: 'HORSE' },
  { w: 'TUNNEL', c: 'UNDERGROUND' }, { w: 'UMPIRE', c: 'SPORT' }, { w: 'VELVET', c: 'FABRIC' },
  { w: 'WALNUT', c: 'NUT' }, { w: 'YOGURT', c: 'FOOD' }, { w: 'ZIPPER', c: 'CLOTHES' },
  { w: 'BRIDGE', c: 'CROSSING' }, { w: 'CANDLE', c: 'LIGHT' }, { w: 'DESERT', c: 'DRY LAND' },
  { w: 'FALCON', c: 'BIRD' }, { w: 'GARDEN', c: 'PLANTS' }, { w: 'HAMMER', c: 'TOOL' },
  { w: 'JACKET', c: 'CLOTHES' }, { w: 'LETTER', c: 'MAIL' }, { w: 'MIRROR', c: 'GLASS' },
  { w: 'OCTOPUS', c: 'SEA ANIMAL' }, { w: 'PIRATE', c: 'SEA' }, { w: 'RIDDLE', c: 'PUZZLE' },
  { w: 'SAILOR', c: 'SEA' }, { w: 'TICKET', c: 'TRAVEL' }, { w: 'VOLCANO', c: 'MOUNTAIN' },
  { w: 'WINDOW', c: 'HOUSE' },
];

// Tier 2: 8-9 letters, rounds 8-10.
export const TIER_2 = [
  { w: 'AVALANCHE', c: 'SNOW' }, { w: 'BUTTERFLY', c: 'INSECT' }, { w: 'CHOCOLATE', c: 'SWEET' },
  { w: 'DISCOVERY', c: 'FINDING' }, { w: 'ELEPHANT', c: 'ANIMAL' }, { w: 'FIREWORKS', c: 'SKY SHOW' },
  { w: 'GRANDMOTHER', c: 'FAMILY' }, { w: 'HOSPITAL', c: 'HEALTH' }, { w: 'INVENTION', c: 'IDEA' },
  { w: 'JOURNEY', c: 'TRAVEL' }, { w: 'KANGAROO', c: 'ANIMAL' }, { w: 'LABYRINTH', c: 'MAZE' },
  { w: 'MOUNTAIN', c: 'HIGH LAND' }, { w: 'NOTEBOOK', c: 'PAPER' }, { w: 'ORCHESTRA', c: 'MUSIC' },
  { w: 'PINEAPPLE', c: 'FRUIT' }, { w: 'QUESTION', c: 'ASKING' }, { w: 'RAINBOW', c: 'SKY' },
  { w: 'STRAWBERRY', c: 'FRUIT' }, { w: 'TELESCOPE', c: 'SPACE' }, { w: 'UMBRELLA', c: 'RAIN' },
  { w: 'VEGETABLE', c: 'FOOD' }, { w: 'WATERFALL', c: 'WATER' }, { w: 'YESTERDAY', c: 'TIME' },
  { w: 'ZEPPELIN', c: 'AIRSHIP' }, { w: 'ADVENTURE', c: 'QUEST' }, { w: 'BACKPACK', c: 'TRAVEL' },
  { w: 'CARPENTER', c: 'BUILDER' }, { w: 'DANGEROUS', c: 'WARNING' }, { w: 'EDUCATION', c: 'SCHOOL' },
  { w: 'FESTIVAL', c: 'PARTY' }, { w: 'GENERATOR', c: 'POWER' }, { w: 'HELICOPTER', c: 'AIRCRAFT' },
  { w: 'IMAGINATION', c: 'DREAMING' }, { w: 'KETCHUP', c: 'SAUCE' }, { w: 'LIBRARY', c: 'BOOKS' },
  { w: 'MARATHON', c: 'RACE' }, { w: 'NEWSPAPER', c: 'NEWS' }, { w: 'OCTOBER', c: 'MONTH' },
  { w: 'PLAYGROUND', c: 'KIDS' },
];

export const TIERS = [TIER_0, TIER_1, TIER_2];

/** True when `letter` is a vowel the thief can steal. */
export function isVowel(letter) {
  return VOWELS.includes(letter);
}

/** The skeleton of `word`: vowels replaced with '_', consonants kept. */
export function skeletonOf(word) {
  return word.split('').map((ch) => (isVowel(ch) ? '_' : ch)).join('');
}
