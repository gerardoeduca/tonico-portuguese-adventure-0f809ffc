import vm from "node:vm";
import fs from "node:fs";

const sourceUrl =
  "https://grammar-groove-exam-prep.lovable.app/assets/index-CFffvEUU.js";
const source = await fetch(sourceUrl).then((response) => {
  if (!response.ok) throw new Error(`English guide asset returned ${response.status}`);
  return response.text();
});
const verbsSource = await fetch(
  "https://grammar-groove-exam-prep.lovable.app/assets/verbos-Cx0IPTGy.js",
).then((response) => {
  if (!response.ok) throw new Error(`English verbs asset returned ${response.status}`);
  return response.text();
});

function findArray(sourceText, startMarker) {
  const start = sourceText.indexOf(startMarker);
  if (start < 0) throw new Error(`Missing array ${startMarker}`);
  const bracket = sourceText.indexOf("[", start);
  let depth = 0;
  let quote = null;
  let escaped = false;

  for (let index = bracket; index < sourceText.length; index += 1) {
    const char = sourceText[index];
    if (quote) {
      if (escaped) {
        escaped = false;
        continue;
      }
      if (char === "\\") {
        escaped = true;
        continue;
      }
      if (char === quote) quote = null;
      continue;
    }
    if (char === '"' || char === "'" || char === "`") {
      quote = char;
    } else if (char === "[") {
      depth += 1;
    } else if (char === "]") {
      depth -= 1;
      if (depth === 0) return sourceText.slice(bracket, index + 1);
    }
  }
  throw new Error(`Unclosed array ${startMarker}`);
}

function evaluateArray(arrayText) {
  const mc = (prompt, options, answer, rule) => ({ type: "mc", prompt, options, answer, rule });
  const text = (prompt, answer, rule, placeholder) => ({
    type: "text",
    prompt,
    answer: Array.isArray(answer) ? answer : [answer],
    rule,
    ...(placeholder ? { placeholder } : {}),
  });
  const context = vm.createContext({
    Z: mc,
    rd: text,
    Ju: mc,
    Yu: text,
    Zu: mc,
    Qu: text,
    ed: mc,
    td: text,
    id: ["/ɪd/", "/t/", "/d/"],
    ad: ["Estático", "Dinámico"],
  });
  return vm.runInContext(`(${arrayText})`, context);
}

const arrays = [
  evaluateArray(findArray(source, "od=[")),
  evaluateArray(findArray(source, "Xu=[")),
  evaluateArray(findArray(source, "$u=[")),
  evaluateArray(findArray(source, "nd=[")),
];
const modules = arrays.flat().sort((first, second) => first.id - second.id);
if (modules.length !== 13) {
  throw new Error(`Expected 13 English modules, found ${modules.length}`);
}
const verbsArray = findArray(verbsSource, "d=[");
const verbs = vm.runInContext(
  `(${verbsArray}).map(([base,past,participle,meaning])=>({base,past,participle,meaning}))`,
  vm.createContext(),
);
if (verbs.length !== 100) throw new Error(`Expected 100 English verbs, found ${verbs.length}`);

fs.writeFileSync(
  "src/content/ingles.ts",
  `export type EnglishExercise =\n` +
    `  | { type: "mc"; prompt: string; options: string[]; answer: number | string; rule: string }\n` +
    `  | { type: "text"; prompt: string; answer: string[]; rule: string; placeholder?: string };\n\n` +
    `export type EnglishModule = {\n` +
    `  id: number;\n` +
    `  slug: string;\n` +
    `  short: string;\n` +
    `  title: string;\n` +
    `  summary: string;\n` +
    `  sections: { title: string; body?: string; formula?: string[]; table?: { head: string[]; rows: string[][] }; examples?: { aff: string[][]; neg: string[][]; int: string[][] }; alert?: string }[];\n` +
    `  exercises: EnglishExercise[];\n` +
    `};\n\n` +
    `export const englishModules: EnglishModule[] = ${JSON.stringify(modules, null, 2)};\n\n` +
    `export const englishVerbs: { base: string; past: string; participle: string; meaning: string }[] = ${JSON.stringify(verbs, null, 2)};\n`,
);
