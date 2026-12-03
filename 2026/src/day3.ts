import { fileSplitRead } from "./lib/util";

export default class DAY3 {
  private input;
  private MAX_ROWS;
  private MAX_COLS;
  private part1Ans = 0;
  private part2Ans = 0;
  constructor() {
    this.input = fileSplitRead("day3.txt", "utf-8");
    this.MAX_ROWS = this.input.length;
    this.MAX_COLS = this.input[0]?.length ?? 0;
  }

  private getAlignedFromPos(i: number, j: number): number {
    let totalSq = 0,
      row = i,
      col = j,
      space = 1;
    while (row + space < this.MAX_ROWS && col + space < this.MAX_COLS) {
      const corners = [
        this.input[row + space]?.charAt(col),
        this.input[row + space]?.charAt(col + space),
        this.input[row]?.charAt(col + space),
      ];

      if (corners.every((c) => c === "#")) {
        totalSq++;
      }
      space++;
    }
    return totalSq;
  }

  private getRotatedFromPos(i: number, j: number): number {
    let totalSq = 0;
    for (let row = i + 1; row < this.MAX_ROWS; row++) {
      for (let col = j + 1; col < this.MAX_COLS; col++) {
        if (this.input[row]?.charAt(col) === "#") {
          const dx = row - i;
          const dy = col - j;
          const [c1, c2] = [
            this.input[i + dy]?.charAt(j - dx),
            this.input[row + dy]?.charAt(col - dx),
          ];
          if (c1 && c2 && c1 === "#" && c2 === "#") {
            totalSq++;
          }
        }
      }
    }
    return totalSq;
  }

  private part1() {
    for (let i = 0; i < this.MAX_ROWS; i++) {
      for (let j = 0; j < this.MAX_COLS; j++) {
        if (this.input[i]?.charAt(j) === "#") {
          // only calc grid aligned squares
          this.part1Ans += this.getAlignedFromPos(i, j);
          // only calc rotated squares
          if (j !== 0 && j !== this.MAX_COLS - 1 && i !== this.MAX_ROWS - 1) {
            this.part2Ans += this.getRotatedFromPos(i, j);
          }
        }
      }
    }
    console.log("Part1:", this.part1Ans);
  }

  private part2() {
    console.log("Part2:", this.part1Ans + this.part2Ans);
  }

  run() {
    console.time(this.constructor.name);
    this.part1();
    this.part2();
    console.timeEnd(this.constructor.name);
  }
}
