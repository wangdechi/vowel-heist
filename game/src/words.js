// The word list, written for this game: common English words in three
// length tiers, each with a one-word category hint so a skeleton is always
// solvable. Every word holds at least one vowel; none relies on Y as a vowel.
// 180 words in all: 60 per tier.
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
  { w: 'TRAIN', c: 'TRAVEL' }, { w: 'BERRY', c: 'FRUIT' }, { w: 'CANDY', c: 'SWEET' },
  { w: 'DELTA', c: 'RIVER' }, { w: 'FABLE', c: 'STORY' }, { w: 'GIANT', c: 'BIG' },
  { w: 'HONEY', c: 'SWEET' }, { w: 'JELLY', c: 'FOOD' }, { w: 'KOALA', c: 'ANIMAL' },
  { w: 'LION', c: 'ANIMAL' }, { w: 'MANGO', c: 'FRUIT' }, { w: 'NEST', c: 'BIRD' },
  { w: 'OTTER', c: 'ANIMAL' }, { w: 'PEACH', c: 'FRUIT' }, { w: 'QUIZ', c: 'GAME' },
  { w: 'ROSE', c: 'FLOWER' }, { w: 'STAR', c: 'SKY' }, { w: 'TULIP', c: 'FLOWER' },
  { w: 'VILLA', c: 'HOUSE' }, { w: 'WOLF', c: 'ANIMAL' }, { w: 'YOGA', c: 'SPORT' },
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
  { w: 'WINDOW', c: 'HOUSE' }, { w: 'ACTION', c: 'GAME' }, { w: 'BASKET', c: 'SPORT' },
  { w: 'CAMERA', c: 'PHOTO' }, { w: 'DRAGON', c: 'MYTH' }, { w: 'ECLIPSE', c: 'SKY' },
  { w: 'FROZEN', c: 'COLD' }, { w: 'GALAXY', c: 'SPACE' }, { w: 'HELMET', c: 'SPORT' },
  { w: 'INSECT', c: 'BUG' }, { w: 'KARATE', c: 'SPORT' }, { w: 'LADDER', c: 'CLIMB' },
  { w: 'MARBLE', c: 'STONE' }, { w: 'NECTAR', c: 'SWEET' }, { w: 'PLANET', c: 'SPACE' },
  { w: 'QUARTZ', c: 'STONE' }, { w: 'SATURN', c: 'PLANET' }, { w: 'TEMPLE', c: 'PLACE' },
  { w: 'VOYAGE', c: 'TRIP' }, { w: 'YELLOW', c: 'COLOUR' }, { w: 'ZODIAC', c: 'STARS' },
];

// Tier 2: 8-9 letters, rounds 8-10.
export const TIER_2 = [
  { w: 'AVALANCHE', c: 'SNOW' }, { w: 'BUTTERFLY', c: 'INSECT' }, { w: 'CHOCOLATE', c: 'SWEET' },
  { w: 'DISCOVERY', c: 'FINDING' }, { w: 'ELEPHANT', c: 'ANIMAL' }, { w: 'FIREWORKS', c: 'SKY SHOW' },
  { w: 'SUNFLOWER', c: 'FLOWER' }, { w: 'HOSPITAL', c: 'HEALTH' }, { w: 'INVENTION', c: 'IDEA' },
  { w: 'WANDERER', c: 'TRAVEL' }, { w: 'KANGAROO', c: 'ANIMAL' }, { w: 'LABYRINTH', c: 'MAZE' },
  { w: 'MOUNTAIN', c: 'HIGH LAND' }, { w: 'NOTEBOOK', c: 'PAPER' }, { w: 'ORCHESTRA', c: 'MUSIC' },
  { w: 'PINEAPPLE', c: 'FRUIT' }, { w: 'QUESTION', c: 'ASKING' }, { w: 'RAINSTORM', c: 'SKY' },
  { w: 'BLUEBERRY', c: 'FRUIT' }, { w: 'TELESCOPE', c: 'SPACE' }, { w: 'UMBRELLA', c: 'RAIN' },
  { w: 'VEGETABLE', c: 'FOOD' }, { w: 'WATERFALL', c: 'WATER' }, { w: 'YESTERDAY', c: 'TIME' },
  { w: 'ZEPPELIN', c: 'AIRSHIP' }, { w: 'ADVENTURE', c: 'QUEST' }, { w: 'BACKPACK', c: 'TRAVEL' },
  { w: 'CARPENTER', c: 'BUILDER' }, { w: 'DANGEROUS', c: 'WARNING' }, { w: 'EDUCATION', c: 'SCHOOL' },
  { w: 'FESTIVAL', c: 'PARTY' }, { w: 'GENERATOR', c: 'POWER' }, { w: 'AEROPLANE', c: 'AIRCRAFT' },
  { w: 'DAYDREAM', c: 'DREAMING' }, { w: 'SPAGHETTI', c: 'FOOD' }, { w: 'BOOKSHOP', c: 'BOOKS' },
  { w: 'MARATHON', c: 'RACE' }, { w: 'NEWSPAPER', c: 'NEWS' }, { w: 'NOVEMBER', c: 'MONTH' },
  { w: 'TREEHOUSE', c: 'KIDS' }, { w: 'AIRPLANE', c: 'FLYING' }, { w: 'BIRTHDAY', c: 'PARTY' },
  { w: 'CALENDAR', c: 'TIME' }, { w: 'HURRICANE', c: 'STORM' }, { w: 'JELLYFISH', c: 'SEA' },
  { w: 'KEYBOARD', c: 'TYPING' }, { w: 'LEMONADE', c: 'DRINK' }, { w: 'MOONLIGHT', c: 'NIGHT' },
  { w: 'QUICKSAND', c: 'DANGER' }, { w: 'RAINCOAT', c: 'RAIN' }, { w: 'SANDWICH', c: 'FOOD' },
  { w: 'TROMBONE', c: 'MUSIC' }, { w: 'UNIVERSE', c: 'SPACE' }, { w: 'ZUCCHINI', c: 'FOOD' },
  { w: 'BACKSTAGE', c: 'THEATRE' }, { w: 'CROSSWORD', c: 'PUZZLE' }, { w: 'EVERGREEN', c: 'TREE' },
  { w: 'FOOTPRINT', c: 'TRACK' }, { w: 'HONEYMOON', c: 'TRIP' }, { w: 'SNOWFLAKE', c: 'SNOW' },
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
