import { readFile, writeFile, mkdir, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { format } from 'prettier';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const specs = JSON.parse(
  await readFile(join(root, 'packages/core/icons/icons.json'), 'utf8'),
);
const check = process.argv.includes('--check');

const pascal = (name) =>
  name
    .split('-')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('');

const expected = new Map();

for (const icon of specs) {
  const exportName = `icon${pascal(icon.name)}`;
  const moduleSource = await format(
    `import { defineIcon } from '../lib/icon-definition.js';

export const ${exportName} = defineIcon(${JSON.stringify(icon, null, 2)});
`,
    { parser: 'typescript', singleQuote: true },
  );
  expected.set(`packages/core/src/icons/${icon.name}.ts`, moduleSource);

  const filled = icon.variant === 'filled';
  const canFill =
    (filled || icon.stroke === 'none') &&
    icon.stroke !== 'currentColor' &&
    icon.paths.every((path) => path.trim().endsWith('z'));
  // Compound contours preserve cutouts; authored layers must instead paint
  // separately so their overlaps do not become even-odd holes.
  const transform = icon.transform ? ` transform="${icon.transform}"` : '';
  const legacyPaths =
    canFill && !icon.separatePaths
      ? `  <path${transform} d="${icon.paths.join(' ')}"/>`
      : icon.paths
          .map((path) => `  <path${transform} d="${path}"/>`)
          .join('\n');
  const paths = icon.elements
    ? icon.elements
        .map(({ tag, ...attributes }) => {
          const names = {
            strokeWidth: 'stroke-width',
            linecap: 'stroke-linecap',
            fillRule: 'fill-rule',
          };
          const attrs = Object.entries(attributes).map(
            ([name, value]) => `${names[name] ?? name}="${value}"`,
          );
          if (!attributes.linecap) attrs.push('stroke-linecap="butt"');
          if (!attributes.fillRule) attrs.push('fill-rule="nonzero"');
          return `  <${tag} ${attrs.join(' ')}/>`;
        })
        .join('\n')
    : legacyPaths;
  const strokeWidth = filled ? '2.24' : '1.75';
  const stroke = icon.stroke ?? 'currentColor';
  expected.set(
    `packages/core/svg/${icon.name}.svg`,
    `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="${canFill ? 'currentColor' : 'none'}" stroke="${stroke}" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round" fill-rule="${icon.fillRule ?? 'evenodd'}" clip-rule="evenodd" aria-hidden="true">\n${paths}\n</svg>\n`,
  );
}

const imports = specs
  .map((icon) => {
    const exportName = `icon${pascal(icon.name)}`;
    return `import { ${exportName} } from './${icon.name}.js';`;
  })
  .join('\n');
const exports = specs
  .map(
    (icon) => `export { icon${pascal(icon.name)} } from './${icon.name}.js';`,
  )
  .join('\n');
const names = specs.map((icon) => `icon${pascal(icon.name)}`).join(',\n  ');
const nameUnion = specs.map((icon) => `  | '${icon.name}'`).join('\n');
const familyUnion = specs
  .filter((icon) => icon.variant !== 'filled')
  .map((icon) => `  | '${icon.name}'`)
  .join('\n');
expected.set(
  'packages/core/src/icon-names.ts',
  await format(
    `// Generated from icons.json. Types only: importing Core root retains no glyphs.\nexport type NeuralIconName =\n${nameUnion};\n\nexport type NeuralIconFamily =\n${familyUnion};\n`,
    { parser: 'typescript', singleQuote: true },
  ),
);
const indexSource = await format(
  `${imports}
import type { NeuralIconDefinition } from '../lib/icon-definition.js';
import type { NeuralIconName, NeuralIconFamily } from '../icon-names.js';

${exports}

type CatalogIcon = NeuralIconDefinition & { name: NeuralIconName; family: NeuralIconFamily };
function freezeCatalog(...icons: CatalogIcon[]): readonly CatalogIcon[] { return Object.freeze(icons); }
export const neuralIcons = freezeCatalog(
  ${names},
);

export type { NeuralIconName, NeuralIconFamily } from '../icon-names.js';
`,
  { parser: 'typescript', singleQuote: true },
);
expected.set('packages/core/src/icons/index.ts', indexSource);

const table = specs
  .map(
    (icon) =>
      `| \`${icon.name}\` | ${icon.category} | ${icon.tags.join(', ')} |`,
  )
  .join('\n');
expected.set(
  'docs/icon-inventory.md',
  await format(
    `# Icon inventory\n\nGenerated from \`packages/core/icons/icons.json\`. Do not edit by hand.\n\n| Name | Category | Search tags |\n| --- | --- | --- |\n${table}\n\nTotal: **${specs.length} icons**.\n`,
    { parser: 'markdown' },
  ),
);

let failed = false;
// A removed/renamed spec must not leave an orphaned import or SVG in a package.
// Report these files rather than deleting potentially hand-authored work.
for (const directory of ['packages/core/src/icons', 'packages/core/svg']) {
  const files = await readdir(join(root, directory)).catch(() => []);
  for (const file of files) {
    if (!expected.has(`${directory}/${file}`)) {
      console.error(
        `Unexpected generated artifact; review and remove: ${directory}/${file}`,
      );
      failed = true;
    }
  }
}
for (const [relativePath, content] of expected) {
  const absolutePath = join(root, relativePath);
  if (check) {
    const current = await readFile(absolutePath, 'utf8').catch(() => null);
    if (current !== content) {
      console.error(`Out of date: ${relativePath}`);
      failed = true;
    }
  } else {
    await mkdir(dirname(absolutePath), { recursive: true });
    await writeFile(absolutePath, content);
  }
}

if (failed) process.exit(1);
console.log(
  check
    ? `Verified ${expected.size} generated files.`
    : `Generated ${expected.size} files from ${specs.length} icon specs.`,
);
