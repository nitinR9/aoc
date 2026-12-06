export type Color = "r" | "o" | "y" | "g" | "b" | "v";

type OperationTypes = '*' | '/' | '->' | 'oct' | 'bksp' | 'push';

export type Operation = {
  value: [string, string] | string | null;
  type: OperationTypes,
  press: (s: string) => string
}

