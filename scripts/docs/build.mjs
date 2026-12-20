import fs from 'node:fs';
import path from 'node:path';

import prettier from 'prettier';

import { ENTRIES_DIR, OUTPUT_FILE, OUTPUT_HEADER, ROOT } from './constants.mjs';
import { buildSpecimenCode } from './utils/build-code.mjs';
import { extractExamples } from './utils/extract-specimens.mjs';
import { parseEntryTitles } from './utils/parse-entry.mjs';

const prettierConfig = { ...(await prettier.resolveConfig(OUTPUT_FILE)), parser: 'typescript' };

const format = (code) => prettier.format(code, prettierConfig);

const readSlug = async (slug) => {
  const dir = path.join(ENTRIES_DIR, slug);
  const read = (suffix) => {
    const file = path.join(dir, `${slug}.${suffix}`);
    return { file, text: fs.readFileSync(file, 'utf8') };
  };
  const entry = read('entry.ts');
  const examplesFile = read('examples.tsx');
  const titles = parseEntryTitles(entry.file, entry.text);
  const { source, examples, warnings } = extractExamples(examplesFile.file, examplesFile.text);
  const byTitle = {};
  for (const example of examples) {
    const title = titles.get(example.name);
    if (!title) continue;
    const labels = example.specimens.map((specimen) => specimen.label);
    const duplicate = labels.find((label, index) => labels.indexOf(label) !== index);
    if (duplicate) throw new Error(`${slug}/${title}: duplicated label "${duplicate}"`);
    byTitle[title] = await Promise.all(
      example.specimens.map(async (specimen) => ({
        label: specimen.label,
        code: (await format(buildSpecimenCode({ source, example, specimen, slug }))).trimEnd(),
      }))
    );
  }
  return { byTitle, warnings: warnings.map((warning) => `${slug} ${warning}`) };
};

const slugs = fs
  .readdirSync(ENTRIES_DIR, { withFileTypes: true })
  .filter((dirent) => dirent.isDirectory())
  .map((dirent) => dirent.name)
  .sort();

const output = {};
const warnings = [];
for (const slug of slugs) {
  const result = await readSlug(slug);
  output[slug] = result.byTitle;
  warnings.push(...result.warnings);
}

fs.mkdirSync(path.dirname(OUTPUT_FILE), { recursive: true });
fs.writeFileSync(
  OUTPUT_FILE,
  await prettier.format(`${OUTPUT_HEADER}${JSON.stringify(output)};\n`, prettierConfig)
);

warnings.forEach((warning) => console.warn(`warn ${warning}`));
console.log(`specimens: ${path.relative(ROOT, OUTPUT_FILE)} (${slugs.length} components)`);
