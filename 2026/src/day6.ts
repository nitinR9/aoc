import fs from "fs";
import { fileSplitRead } from "./lib/util";

type MapValue = [number, Set<number>];
type Point = [number, number];

export default class DAY6 {
  private manual: Map<number, Set<number>>;
  private coords: Map<number, Point>;
  private grid;
  private size: number;

  constructor() {
    const pairs = fileSplitRead("day6.txt", "utf-8")
      .map((s) => {
        const [k, v] = s.split("-") as [string, string];
        return [+k!, new Set(v.split(",").map((n) => +n))] as MapValue;
      })
      .reduce((acc: MapValue[], curr) => {
        const [key, values] = curr;
        const index = acc.findIndex((i: MapValue) => i[0] === key);
        if (index === -1) acc.push(curr);
        else {
          for (let value of values) {
            if (acc[index]) acc[index][1].add(value);
          }
        }
        for (const id of values) {
          const index = acc.findIndex((i) => i[0] === id);
          if (index >= 0) acc[index]![1].add(key);
          else acc.push([id, new Set([key])]);
        }
        return acc;
      }, []);

    this.manual = new Map(pairs);
    this.coords = new Map();
    this.size = Math.sqrt(this.manual.size);
    this.grid = Array.from({ length: this.size }, () =>
      Array(this.size).fill(null),
    ) as number[][];
  }

  getDistances(start: number) {
    const dist = new Map<number, number>();
    const map = this.manual;
    function dfs(node: number, distance: number) {
      if (dist.has(node) && dist.get(node)! <= distance) return;

      dist.set(node, distance);

      for (const nextNode of map.get(node)!) {
        dfs(nextNode, distance + 1);
      }
    }

    dfs(start, 0);
    return dist;
  }

  private part1() {
    const corners = this.manual.keys().filter(
      (k) => this.manual.get(k)?.size === 2,
    ).toArray();
    const topLeft = corners[0] as number;
    const d0 = this.getDistances(topLeft);

    const [topRight, bottomLeft] = corners.filter(
      (node) => node !== topLeft && d0.get(node) === this.size - 1,
    ) as [number, number];

    const dRight = this.getDistances(topRight);
    const dBottom = this.getDistances(bottomLeft);

    for (const node of this.manual.keys()) {
      const [a, b, c] = [d0.get(node), dRight.get(node), dBottom.get(node)] as [
        number,
        number,
        number,
      ];

      const row = (a + c - (this.size - 1)) / 2;
      const col = (a + b - (this.size - 1)) / 2;
      this.coords.set(node, [row, col]);
      this.grid[row]![col]! = node;
    }
    const mid = Math.floor((this.size - 1) / 2);
    console.log("Part1:", this.grid[mid]![mid]!);
  }

  private part2() {
    const target = new Map<number, Point>([
      [1, [47, 30]],
      [2, [29, 59]],
      [3, [56, 35]],
    ]);

    const orientations = [
      ([r, c]: Point): Point => [r, c],
      ([r, c]: Point): Point => [c, -r],
      ([r, c]: Point): Point => [-r, -c],
      ([r, c]: Point): Point => [-c, r],
      ([r, c]: Point): Point => [r, -c],
      ([r, c]: Point): Point => [c, r],
      ([r, c]: Point): Point => [-r, c],
      ([r, c]: Point): Point => [-c, -r],
    ];

    for (const orientation of orientations) {
      const p1 = orientation(this.coords.get(1)!);
      const p2 = orientation(this.coords.get(2)!);
      const p3 = orientation(this.coords.get(3)!);

      const [tx, ty] = [target.get(1)![0] - p1[0], target.get(1)![1] - p1[1]];
      const p2t: Point = [p2[0] + tx, p2[1] + ty];
      const p3t: Point = [p3[0] + tx, p3[1] + ty];

      const ok =
        p2t[0] === target.get(2)![0] &&
        p2t[1] === target.get(2)![1] &&
        p3t[0] === target.get(3)![0] &&
        p3t[1] === target.get(3)![1];
      
      if (!ok)
        continue;

      const [x, y] = orientation(this.coords.get(2026)!);

      console.log('Part2:', `${x+tx},${y+ty}`)
      break;
    }
  }

  run() {
    console.time(this.constructor.name);
    this.part1();
    this.part2();
    console.timeEnd(this.constructor.name);
  }
}
