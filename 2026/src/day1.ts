import { fileSplitRead } from "./lib/util";

export default class DAY1 {
  private map: Map<number, number>;
  constructor() {
    this.map = new Map();
    const input = fileSplitRead("day1.txt", "utf-8").map((n) => Number(n));

    for (let num of input) {
      const count = this.map.get(num);
      if (!count) this.map.set(num, 1);
      else this.map.set(num, count + 1);
    }
  }

  private part1() {
    const [i1, i2, i3] = this.map
      .entries()
      .toArray()
      .toSorted((a, b) => b[1] - a[1])
      .slice(0, 3);
    if (!i1 || !i2 || !i3) return;
    console.log("Part1:", i1[0] * i2[0] * i3[0]);
  }

  private part2() {
    const [i1, i2, i3] = this.map
      .entries()
      .toArray()
      .toSorted((a, b) => a[1] - b[1])
      .slice(0, 3);
    if (!i1 || !i2 || !i3) return;
    console.log("Part2:", i1[0] * i2[0] * i3[0]);
  }

  run() {
    console.time(this.constructor.name);
    this.part1();
    this.part2();
    console.timeEnd(this.constructor.name);
  }
}
