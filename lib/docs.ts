import type { Language } from "./types";

export const docs: Record<string, Record<Language, string>> = {
  "align-content": {
    en: "<p>Aligns a flex container's lines when there is extra space on the cross axis.</p><code>flex-start</code> <code>flex-end</code> <code>center</code> <code>space-between</code> <code>space-around</code> <code>space-evenly</code> <code>stretch (default)</code>",
    id: "<p>Menyelaraskan baris-baris dalam kontainer flex ketika tersedia ruang tambahan pada sumbu silang.</p><code>flex-start</code> <code>flex-end</code> <code>center</code> <code>space-between</code> <code>space-around</code> <code>space-evenly</code> <code>stretch (bawaan)</code>",
  },
  "align-items": {
    en: "<p>Aligns flex items along the cross axis.</p><code>flex-start</code> <code>flex-end</code> <code>center</code> <code>baseline</code> <code>stretch (default)</code>",
    id: "<p>Menyelaraskan item flex pada sumbu silang.</p><code>flex-start</code> <code>flex-end</code> <code>center</code> <code>baseline</code> <code>stretch (bawaan)</code>",
  },
  "align-self": {
    en: "<p>Aligns a flex item along the cross axis, overriding the <code>align-items</code> value.</p><code>flex-start</code> <code>flex-end</code> <code>center</code> <code>baseline</code> <code>stretch</code>",
    id: "<p>Menyelaraskan sebuah item flex pada sumbu silang dengan mengabaikan nilai <code>align-items</code>.</p><code>flex-start</code> <code>flex-end</code> <code>center</code> <code>baseline</code> <code>stretch</code>",
  },
  "flex-direction": {
    en: "<p>Defines the direction of the main axis.</p><code>row (default)</code> <code>row-reverse</code> <code>column</code> <code>column-reverse</code>",
    id: "<p>Menentukan arah sumbu utama.</p><code>row (bawaan)</code> <code>row-reverse</code> <code>column</code> <code>column-reverse</code>",
  },
  "flex-flow": {
    en: "<p>Shorthand property for <code>flex-direction</code> and <code>flex-wrap</code>.</p><code>&lt;flex-direction&gt; &lt;flex-wrap&gt;</code>",
    id: "<p>Properti singkatan untuk <code>flex-direction</code> dan <code>flex-wrap</code>.</p><code>&lt;flex-direction&gt; &lt;flex-wrap&gt;</code>",
  },
  "flex-wrap": {
    en: "<p>Specifies whether flex items stay on one line or wrap onto multiple lines.</p><code>nowrap (default)</code> <code>wrap</code> <code>wrap-reverse</code>",
    id: "<p>Menentukan apakah item flex dipaksa berada pada satu baris atau dapat dibungkus ke beberapa baris.</p><code>nowrap (bawaan)</code> <code>wrap</code> <code>wrap-reverse</code>",
  },
  "justify-content": {
    en: "<p>Aligns flex items along the main axis.</p><code>flex-start (default)</code> <code>flex-end</code> <code>center</code> <code>space-between</code> <code>space-around</code> <code>space-evenly</code>",
    id: "<p>Menyelaraskan item flex pada sumbu utama.</p><code>flex-start (bawaan)</code> <code>flex-end</code> <code>center</code> <code>space-between</code> <code>space-around</code> <code>space-evenly</code>",
  },
  order: {
    en: "<p>Specifies the order of a flex item.</p><code>&lt;integer&gt; (... -1, 0 (default), 1, ...)</code>",
    id: "<p>Menentukan urutan item flex.</p><code>&lt;integer&gt; (... -1, 0 (bawaan), 1, ...)</code>",
  },
};
