import fs from "fs";

const FILEPATH = "./src/static/";

export function fileSplitRead(
  name: string,
  encoding: BufferEncoding,
  splitString?: string,
): string[] {
  if (splitString === undefined)
    return fs
      .readFileSync(FILEPATH + name, { encoding })
      .split("\r\n");

  return fs
    .readFileSync(FILEPATH + name, { encoding })
    .split(splitString);
}

export function fileRead(name: string, encoding: BufferEncoding) {
  return fs.readFileSync(FILEPATH + name, { encoding })
}
