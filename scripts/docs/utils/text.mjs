export const dedent = (text) => {
  const lines = text.replace(/^\n+|\s+$/g, '').split('\n');
  const indents = lines
    .slice(1)
    .filter((line) => line.trim())
    .map((line) => line.match(/^ */)[0].length);
  const indent = indents.length ? Math.min(...indents) : 0;
  return [lines[0].trimStart(), ...lines.slice(1).map((line) => line.slice(indent))].join('\n');
};

export const toPascalCase = (slug) =>
  slug
    .split('-')
    .map((part) => part[0].toUpperCase() + part.slice(1))
    .join('');

export const stripExport = (text) => text.replace(/^export\s+/, '');
