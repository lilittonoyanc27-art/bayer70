import { WordItem, getCategory } from "./words_data_1";
import { WORDS_PART_2 } from "./words_data_2";
import { WORDS_PART_3 } from "./words_data_3";
import { WORDS_PART_4 } from "./words_data_4";
import { RAW_WORDS } from "./words_data_1";

// Combine everything cleanly
const allRaw = [
  ...RAW_WORDS,
  ...WORDS_PART_2,
  ...WORDS_PART_3,
  ...WORDS_PART_4,
];

// Give each word a unique ID and assign categories
export const WORDS: WordItem[] = allRaw.map((w, index) => {
  const armClean = w.arm.trim();
  const espClean = w.esp.trim();
  const category = getCategory(armClean, espClean);

  return {
    id: `word_${index}_${w.part}`,
    arm: armClean,
    esp: espClean,
    part: w.part,
    category,
  };
});

export { getCategory, CATEGORIES } from "./words_data_1";
export type { WordItem };
