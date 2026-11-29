# Linguistic Reference Examples (Few-Shot Standard)

Use these examples as the gold standard for `/api/analyze` system prompts and TypeScript schema design. The default explanation language is **English**, dynamically adaptable via `targetLang`.

---

## Example 1: Vietnamese Input – Hybrid Compound (*kết nối*)
- **Input:** `kết nối` (detected language: `vi`)
- **Chữ Hán-Nôm Standard:** `結𬘯`
- **Variants:** `結𧶄`, `結餒`
- **English Translation & Nuance:** to connect, link, network (widely used in both everyday communication and modern tech/social contexts)
- **Character Breakdown:**
  1. **`kết` (`結`)**
     - **Type:** `Từ Hán-Việt`
     - **Meaning:** to tie, bind, join, conclude
     - **Structure:** Semantic radical `糸` (silk/thread) + phonetic component `吉` (*cát* / *jí*).
     - **Chinese:** Traditional `結` / Simplified `结` | Pinyin: `jié` | Example: `结合` (*jiéhé* – to combine)
     - **Japanese:** Kanji `結` | On-yomi: `ケツ` (*ketsu*) | Kun-yomi: `むす.ぶ` (*musubu*) | Example: `結合` (*ketsugō* – union/combination)
  2. **`nối` (`𬘯`)**
     - **Type:** `Từ thuần Việt` (Indigenous Nôm character)
     - **Meaning:** to continue, attach, join end-to-end
     - **Structure:** Phono-semantic compound: semantic radical `糸` (silk/thread, indicating tying/linking) + phonetic component `内` (*nội* $\rightarrow$ *nối*).
     - **Chinese:** No direct character cognate (semantic equivalent: `接` *jiē* or `连` *lián*)
     - **Japanese:** No direct character cognate (semantic equivalent: `繋ぐ` *tsunagu* or `続く` *tsuzuku*)
- **Sinosphere Usage Comparison:**
  - While Chinese (`结合` *jiéhé*) and Japanese (`結合` *ketsugō*) rely on purely Sino-xenic compounds (which corresponds to formal Vietnamese `kết hợp` `結合`), modern Vietnamese prefers the hybrid Hán-Nôm compound `kết nối` (`結𬘯`) in everyday and digital contexts (e.g., *kết nối mạng* – network connection).

---

## Example 2: English Input – Bidirectional Resolution (*construction / to build*)
- **Input:** `to build` (detected language: `en`)
- **Resolved Primary Vietnamese Term:** `xây dựng`
- **Alternative Vietnamese Terms:** `kiến thiết` (formal Hán-Việt), `làm nhà` (colloquial, for houses)
- **Chữ Hán-Nôm Standard:** `𡏦堅`
- **Variants:** `𡏦𥩯`
- **English Translation & Nuance:** to build, construct, establish (used for both physical buildings and abstract concepts like relationships or nations)
- **Character Breakdown:**
  1. **`xây` (`𡏦`)**
     - **Type:** `Từ thuần Việt`
     - **Meaning:** to lay bricks, build, construct
     - **Structure:** Semantic radical `土` (earth/soil) + phonetic/semantic element indicating building up.
  2. **`dựng` (`堅`)**
     - **Type:** `Từ thuần Việt` (borrowed/adapted character)
     - **Meaning:** to erect, set upright, establish
     - **Structure:** Uses `堅` (*kiên* – firm/solid) or Nôm `𥩯` (`立` stand + phonetic `孕` *dựng*).
- **Sinosphere Usage Comparison:**
  - **Formal Hán-Việt Equivalent:** `kiến thiết` (`建設`) or `kiến tạo` (`建造`).
  - **Chinese:** `建设` / `建設` (*jiànshè* – construction/development) or `建造` (*jiànzào*).
  - **Japanese:** `建設` (*kensetsu* – construction/establishment) or `建てる` (*tateru* – to build).
  - **Comparison Note:** Unlike Chinese and Japanese, which use `建設` across both everyday and formal registers, Vietnamese reserves `kiến thiết` (`建設`) for state/macro-level development and uses the indigenous Nôm compound `xây dựng` (`𡏦堅`) as the universal everyday and professional standard.