import type { DefaultTheme } from "styled-components";

export type DeepMutable<T> = T extends (...args: never[]) => unknown
  ? T
  : T extends object
    ? { -readonly [P in keyof T]: DeepMutable<T[P]> }
    : T;

export type WithTheme<T = unknown> = T & { theme: DefaultTheme };
