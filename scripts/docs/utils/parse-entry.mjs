import ts from 'typescript';

import { parseFile, walk } from './ast.mjs';

export const parseEntryTitles = (fileName, text) => {
  const titles = new Map();
  walk(parseFile(fileName, text), (node) => {
    if (!ts.isObjectLiteralExpression(node)) return;
    const props = Object.fromEntries(
      node.properties
        .filter((prop) => ts.isPropertyAssignment(prop))
        .map((prop) => [prop.name.getText(), prop.initializer])
    );
    if (props.Preview && props.title && ts.isStringLiteral(props.title)) {
      titles.set(props.Preview.getText(), props.title.text);
    }
  });
  return titles;
};
