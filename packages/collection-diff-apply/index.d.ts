// Definitions by: Eddie Atkinson <https://github.com/eddie-atkinson>

type Operation = "add" | "replace" | "remove" | "move";

type DiffOps = Array<{
  op: Operation;
  path: Array<string | number>;
  value?: any;
  from?: Array<string | number>;
}>;

// Ops whose paths are JSON Patch strings (e.g. "/a/b"), as produced by
// just-diff's jsonPatchPathConverter. These need a path converter so
// diffApply can turn each string path back into an array path.
type JSONPatchDiffOps = Array<{
  op: Operation;
  path: string;
  value?: any;
  from?: string;
}>;

type PathConverter = (path: string) => string[];

export function diffApply<T extends object>(
  obj: T,
  diff: DiffOps,
  pathConverter?: PathConverter
): T;
export function diffApply<T extends object>(
  obj: T,
  diff: JSONPatchDiffOps,
  pathConverter: PathConverter
): T;
export const jsonPatchPathConverter: PathConverter;
