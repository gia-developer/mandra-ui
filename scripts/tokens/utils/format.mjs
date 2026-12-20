import { REM_BASE } from '../constants.mjs';

export const camelCase = (name) => name.replace(/-([a-z0-9])/g, (_, char) => char.toUpperCase());

export const toRem = (px) => `${px / REM_BASE}rem`;

export const toJson = (value) => JSON.stringify(value, null, 2);
