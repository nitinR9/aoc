import { fileRead, fileSplitRead } from "./lib/util";
import type { Color as Waypoint } from './lib/types';

export default class DAY2 {
  private program;
  private waypoints;
  private priority: Record<Waypoint, number> = {
    r: 0,
    o: 5,
    y: 4,
    g: 3,
    b: 2,
    v: 1,
  };
  constructor() {
    this.program = fileRead("day2.txt", "utf-8");
    this.waypoints = "roygbv".repeat(10000);
  }

  private part1() {
    let ans = 0;
    let curr = 0;
    for (let char of this.program) {
      do {
        curr++;
        ans++;
      } while (char !== this.waypoints[curr]);
    }
    console.log("Part1:", ans);
  }

  private part2() {
    let ans = 0;
    let curr = 0;
    const input = this.program.split("") as Waypoint[];
    this.program = input
      .toSorted((a, b) => this.priority[a] - this.priority[b])
      .join("");
    for (let char of this.program) {
      do {
        curr++;
        ans++;
      } while (char !== this.waypoints[curr]);
    }
    console.log("Part2:", ans);
  }

  run() {
    console.time(this.constructor.name);
    this.part1();
    this.part2();
    console.timeEnd(this.constructor.name);
  }
}
