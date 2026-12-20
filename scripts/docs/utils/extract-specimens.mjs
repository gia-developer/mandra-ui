import ts from 'typescript';

import { SPECIMEN_TAG } from '../constants.mjs';
import { isExported, parseFile, tagName, walk } from './ast.mjs';

const readLabel = (element) => {
  const attribute = element.openingElement.attributes.properties.find(
    (prop) => ts.isJsxAttribute(prop) && prop.name.getText() === 'label'
  );
  const value = attribute?.initializer;
  if (value && ts.isStringLiteral(value)) return value.text;
  const expression = value && ts.isJsxExpression(value) ? value.expression : undefined;
  if (expression && ts.isNoSubstitutionTemplateLiteral(expression)) return expression.text;
  if (expression && ts.isStringLiteral(expression)) return expression.text;
  throw new Error(`${SPECIMEN_TAG} needs a static label: ${element.getText().slice(0, 80)}`);
};

const meaningfulChildren = (element) =>
  element.children.filter((child) => !(ts.isJsxText(child) && !child.text.trim()));

const findReturnedJsx = (fn) => {
  const statement = fn.body.statements.find((current) => ts.isReturnStatement(current));
  let expression = statement?.expression;
  while (expression && ts.isParenthesizedExpression(expression)) expression = expression.expression;
  return { statement, root: expression };
};

const parentElement = (node) => {
  let current = node.parent;
  while (current && !ts.isJsxElement(current)) current = current.parent;
  return current;
};

export const extractExamples = (fileName, text) => {
  const source = parseFile(fileName, text);
  const examples = [];
  const warnings = [];
  for (const statement of source.statements) {
    if (!ts.isFunctionDeclaration(statement) || !isExported(statement) || !statement.body) continue;
    const { statement: returnStatement, root } = findReturnedJsx(statement);
    const specimens = [];
    walk(statement, (node) => {
      if (!ts.isJsxElement(node) || tagName(node) !== SPECIMEN_TAG) return;
      const parent = parentElement(node);
      if (parent && parent !== root) {
        warnings.push(
          `${statement.name.text}: "${readLabel(node)}" is inside <${tagName(parent)}>`
        );
      }
      specimens.push({ label: readLabel(node), children: meaningfulChildren(node) });
    });
    const locals = statement.body.statements.filter((current) => current !== returnStatement);
    examples.push({ name: statement.name.text, specimens, locals });
  }
  return { source, examples, warnings };
};
