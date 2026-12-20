import ts from 'typescript';

export const parseFile = (fileName, text) =>
  ts.createSourceFile(fileName, text, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);

export const walk = (node, visit) => {
  visit(node);
  ts.forEachChild(node, (child) => walk(child, visit));
};

const isNameOnly = (node) => {
  const parent = node.parent;
  if (!parent) return false;
  if (ts.isPropertyAccessExpression(parent) && parent.name === node) return true;
  if (ts.isPropertyAssignment(parent) && parent.name === node) return true;
  if (ts.isJsxAttribute(parent) && parent.name === node) return true;
  return false;
};

export const collectIdentifiers = (nodes) => {
  const names = new Set();
  for (const node of nodes) {
    walk(node, (current) => {
      if (ts.isIdentifier(current) && !isNameOnly(current)) names.add(current.text);
      if (ts.isShorthandPropertyAssignment(current)) names.add(current.name.text);
    });
  }
  return names;
};

export const declaredNames = (statement) => {
  const names = [];
  const fromBinding = (name) => {
    if (ts.isIdentifier(name)) names.push(name.text);
    else name.elements.forEach((element) => element.name && fromBinding(element.name));
  };
  if (ts.isVariableStatement(statement)) {
    statement.declarationList.declarations.forEach((declaration) => fromBinding(declaration.name));
  } else if (
    (ts.isFunctionDeclaration(statement) || ts.isTypeAliasDeclaration(statement)) &&
    statement.name
  ) {
    names.push(statement.name.text);
  }
  return names;
};

export const isExported = (node) =>
  Boolean(node.modifiers?.some((modifier) => modifier.kind === ts.SyntaxKind.ExportKeyword));

export const tagName = (node) => {
  const opening = ts.isJsxElement(node) ? node.openingElement : node;
  return ts.isJsxSelfClosingElement(opening) || ts.isJsxOpeningElement(opening)
    ? opening.tagName.getText()
    : null;
};
