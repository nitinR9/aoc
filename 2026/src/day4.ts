import { fileSplitRead } from "./lib/util";

export default class DAY4 {
  private input;
  private part1Ans = 0;
  private part2Ans = 0

  constructor() {
    this.input = fileSplitRead("day4.txt", "utf-8");
  }

  private check(code: string, size: number): boolean{
    if (size === code.length)
      return true

    for (let i = 0; i < size; i++){
      let val = null
      for (let j = i; j < code.length; j += size){
        if (code.charAt(j) === '?')
          continue
        
        if (val === null) {
          val = code.charAt(j)
          continue
        }

        if (code.charAt(j) !== val)
          return false
      }
    }

    return true
  }

  private part1() {
    for (let barcode of this.input) {
      for (let len = 1; len <= barcode.length; len++){
        if (this.check(barcode, len)) {
          this.part1Ans += len;
          break
        }
      }
    }
    console.log("Part1:", this.part1Ans);
  }

  private part2() {
    const barcode = this.input.join('');
    for (let len = 1; len <= barcode.length; len++) {
      if (this.check(barcode, len)) {
        this.part2Ans = len;
        break;
      }
    }
    console.log("Part2:", this.part2Ans);
  }

  run() {
    console.time(this.constructor.name);
    this.part1();
    this.part2();
    console.timeEnd(this.constructor.name);
  }
}
