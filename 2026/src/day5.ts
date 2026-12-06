import type { Operation } from "./lib/types";
import { fileRead } from "./lib/util";

export default class DAY5 {
  private buttons;
  private set;
  private part1Ans = 0;
  private part2Ans = 0;

  constructor() {
    this.set = new Set<string>(["0"]);
    this.buttons = fileRead("day5.txt", "utf-8")
      .replaceAll(/[\[|\]]/g, "")
      .split(" ")
      .map((str) => {
        let btn: Operation;
        if (str[0] === "*") {
          btn = {
            type: "*",
            value: str[1]!,
            press: function (s) {
              return String(+s * +this.value!);
            },
          };
        } else if (str[0] === "/") {
          btn = {
            type: "/",
            value: str[1]!,
            press: function (s) {
              return String(Math.floor(+s / +this.value!));
            },
          };
        } else if (str.includes("->")) {
          btn = {
            type: "->",
            value: [str[0]!, str[3]!],
            press: function (s) {
              return s.replaceAll(this.value![0], this.value![1]);
            },
          };
        } else if (str === "oct") {
          btn = {
            type: "oct",
            value: null,
            press: (s) => Number(+s).toString(8),
          };
        } else if (str === "bksp") {
          btn = {
            type: "bksp",
            value: null,
            press: (s) => {
              if (s.length === 1) return "0";
              return s.slice(0, s.length - 1);
            },
          };
        } else {
          btn = {
            type: "push",
            value: str,
            press: (s) => {
              if (s === "0") return str;
              return s + str;
            },
          };
        }
        return btn;
      });
  }

  private combineAtMost3(btn: Operation, noOfPress: number, state: string) {
    if (noOfPress > 3) {
      return;
    }

    state = btn.press(state);
    this.set.add(state);

    for (let btn of this.buttons) {
      this.combineAtMost3(btn, noOfPress + 1, state);
    }
  }

  private combineInfinitely(btn: Operation, state: string) {
    const nextState = btn.press(state);

    if (nextState.length > 4) return;

    if (this.set.has(nextState)) return;

    this.set.add(nextState);

    for (let btn of this.buttons) {
      this.combineInfinitely(btn, nextState);
    }
  }

  private part1() {
    for (let btn of this.buttons) {
      this.combineAtMost3(btn, 1, "0");
    }
    this.part1Ans = this.set
      .entries()
      .toArray()
      .map((v) => +v[0])
      .reduce((sum, curr) => sum + curr, 0);
    console.log("Part1:", this.part1Ans);
  }

  private part2() {
    this.set.clear();
    this.set.add("0");
    for (let btn of this.buttons) {
      this.combineInfinitely(btn, "0");
    }
    this.part2Ans = this.set
      .entries()
      .toArray()
      .map((v) => +v[0])
      .reduce((sum, curr) => sum + curr, 0);
    console.log("Part2:", this.part2Ans);
  }

  run() {
    console.time(this.constructor.name);
    this.part1();
    this.part2();
    console.timeEnd(this.constructor.name);
  }
}
