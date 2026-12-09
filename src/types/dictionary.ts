import { z } from "zod";

// Single source of truth: the same schema types the response, validates it,
// and (via z.toJSONSchema) defines the tool the model must call.
const nullableStr = z.string().nullable();

export const WORD_TYPES = ["Từ Hán-Việt", "Từ thuần Việt", "Hán-Việt Việt hóa"] as const;
export const RELATIONS = [
  "shared_character",
  "shared_radical",
  "shared_phonetic",
  "han_viet_equivalent",
  "synonym",
  "collocation",
] as const;

export const characterAnalysisSchema = z.object({
  syllable: z.string(),
  character: z.string(),
  variants: z.array(z.string()),
  type: z.enum(WORD_TYPES),
  meaning: z.string(),
  structure: z.string(),
  radical: z.string(),
  phonetic_component: nullableStr,
  chinese: z.object({
    traditional: z.string(),
    simplified: z.string(),
    pinyin: z.string(),
    example: z.string(),
  }),
  japanese: z.object({
    kanji: z.string(),
    on_yomi: z.string(),
    kun_yomi: z.string(),
    example: z.string(),
  }),
});

export const dictionaryEntrySchema = z.object({
  input: z.string(),
  // Set when the input was English: the Vietnamese term that was analyzed.
  resolved_vietnamese: nullableStr,
  alternative_vietnamese: z.array(z.string()),
  chu_nom_standard: z.string(),
  chu_nom_variants: z.array(z.string()),
  translation: z.string(),
  character_analysis: z.array(characterAnalysisSchema),
  language_comparison: z.object({
    overview: z.string(),
    han_viet_equivalent: nullableStr,
    comparison_table: z.array(
      z.object({
        language: z.enum(["Vietnamese", "Chinese", "Japanese"]),
        term: z.string(),
        script: z.string(),
        nuance: z.string(),
      }),
    ),
    collocations: z.array(
      z.object({ vietnamese: z.string(), chu_nom: z.string(), translation: z.string() }),
    ),
  }),
  similar_words: z.array(
    z.object({
      vietnamese: z.string(),
      chu_nom: z.string(),
      relation: z.enum(RELATIONS),
      shared_element: nullableStr,
      translation: z.string(),
    }),
  ),
});

export type DictionaryEntry = z.infer<typeof dictionaryEntrySchema>;
export type CharacterAnalysis = z.infer<typeof characterAnalysisSchema>;

export const LANGS = { en: "English", de: "German" } as const;
export type TargetLang = keyof typeof LANGS;

export const analyzeRequestSchema = z.object({
  query: z.string().trim().min(1).max(100),
  targetLang: z.enum(["en", "de"]).default("en"),
});
