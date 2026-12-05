export type TajweedRule = "none" | "madd" | "ghunnah" | "qalqalah";

export type TajweedSpan = {
  text: string;
  rule: TajweedRule;
};

const MADD_RE = /[\u0653\u0670]/u;
const SHADDAH = "\u0651";
const SUKOON_RE = /[\u0652\u06E1]/u;
const COMBINING_MARK_RE = /[\u064B-\u065F\u0670\u06D6-\u06ED\u0610-\u061A]/u;
const QALQALAH_LETTERS = new Set(["ق", "ط", "ب", "ج", "د"]);
const GHUNNAH_LETTERS = new Set(["ن", "م"]);

/**
 * Splits a single Arabic word into base+diacritic clusters annotated with
 * core Tajweed rules (Madd, Ghunnah, Qalqalah) without altering Unicode letterforms.
 */
export const tokenizeTajweed = (word: string): TajweedSpan[] => {
  if (!word) return [];
  const clusters: string[] = [];
  for (const ch of word) {
    if (COMBINING_MARK_RE.test(ch) && clusters.length > 0) {
      clusters[clusters.length - 1] += ch;
    } else {
      clusters.push(ch);
    }
  }

  return clusters.map((cluster) => {
    const base = cluster[0] ?? "";
    let rule: TajweedRule = "none";
    if (MADD_RE.test(cluster)) {
      rule = "madd";
    } else if (GHUNNAH_LETTERS.has(base) && cluster.includes(SHADDAH)) {
      rule = "ghunnah";
    } else if (QALQALAH_LETTERS.has(base) && SUKOON_RE.test(cluster)) {
      rule = "qalqalah";
    }
    return { text: cluster, rule };
  });
};
