import fs from 'fs';

const FILEPATH = './src/static/';

export function fileReader(name: string, encoding: BufferEncoding, splitString?: string): string[]{
  if (!splitString)
    return fs.readFileSync(FILEPATH + name, { encoding: encoding }).split('\r\n')

  return fs.readFileSync(FILEPATH + name, { encoding: encoding }).split(splitString)
}