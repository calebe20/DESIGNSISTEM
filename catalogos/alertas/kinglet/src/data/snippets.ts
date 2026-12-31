import { SNIPPETS_A, type CodeSet } from "./snippetsA";
import { SNIPPETS_B } from "./snippetsB";

export type { CodeSet };

export const SNIPPETS: Record<string, CodeSet> = {
  ...SNIPPETS_A,
  ...SNIPPETS_B,
};
