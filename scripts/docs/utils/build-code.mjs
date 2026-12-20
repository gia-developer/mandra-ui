import ts from 'typescript';

import { SPECIMEN_MODULE_PATTERN } from '../constants.mjs';
import { collectIdentifiers, declaredNames, isExported } from './ast.mjs';
import { dedent, stripExport, toPascalCase } from './text.mjs';

const resolveStatements = (statements, used) => {
  const picked = new Set();
  let changed = true;
  while (changed) {
    changed = false;
    for (const statement of statements) {
      if (picked.has(statement)) continue;
      if (declaredNames(statement).some((name) => used.has(name))) {
        picked.add(statement);
        collectIdentifiers([statement]).forEach((name) => used.add(name));
        changed = true;
      }
    }
  }
  return statements.filter((statement) => picked.has(statement));
};

const buildImports = (source, used) =>
  source.statements
    .filter((statement) => ts.isImportDeclaration(statement))
    .filter((statement) => !SPECIMEN_MODULE_PATTERN.test(statement.moduleSpecifier.text))
    .map((statement) => {
      const clause = statement.importClause;
      const named = clause?.namedBindings;
      const specifiers =
        named && ts.isNamedImports(named)
          ? named.elements
              .filter((element) => used.has(element.name.text))
              .map((element) => element.getText())
          : [];
      const defaultName = clause?.name && used.has(clause.name.text) ? clause.name.text : null;
      if (!specifiers.length && !defaultName) return null;
      const parts = [defaultName, specifiers.length ? `{ ${specifiers.join(', ')} }` : null];
      const typeOnly = clause.isTypeOnly ? 'type ' : '';
      return `import ${typeOnly}${parts.filter(Boolean).join(', ')} from '${statement.moduleSpecifier.text}';`;
    })
    .filter(Boolean);

const buildJsx = (children) => {
  const first = children[0];
  const last = children[children.length - 1];
  const text = dedent(first.getSourceFile().text.slice(first.getStart(), last.getEnd()));
  return children.length > 1 ? `<>\n${text}\n</>` : text;
};

export const buildSpecimenCode = ({ source, example, specimen, slug }) => {
  const used = collectIdentifiers(specimen.children);
  const locals = resolveStatements(example.locals, used);
  const topLevel = resolveStatements(
    source.statements.filter(
      (statement) =>
        !ts.isImportDeclaration(statement) &&
        !(
          ts.isFunctionDeclaration(statement) &&
          isExported(statement) &&
          statement.name.text === example.name
        )
    ),
    used
  );
  const imports = buildImports(source, used);
  const localLines = locals.map((statement) => statement.getText()).join('\n');
  const returnLine = `return (${buildJsx(specimen.children)});`;
  const body = localLines ? [localLines, '', returnLine] : [returnLine];
  const externalImports = imports.filter((line) => !line.includes("from '@/"));
  const aliasImports = imports.filter((line) => line.includes("from '@/"));
  return [
    externalImports.join('\n'),
    aliasImports.join('\n'),
    ...topLevel.map((statement) => stripExport(statement.getText())),
    `export function ${toPascalCase(slug)}Example() {\n${body.join('\n')}\n}`,
  ]
    .filter(Boolean)
    .join('\n\n');
};
