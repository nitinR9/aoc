import DAY1 from "./src/day1";
import DAY2 from "./src/day2";
import DAY3 from "./src/day3";
import DAY4 from "./src/day4";
import DAY5 from "./src/day5";
import DAY6 from "./src/day6";

class Main{
  static run() {
    console.time('AOC2026')
    new DAY1().run()
    new DAY2().run()
    new DAY3().run()
    new DAY4().run()
    new DAY5().run()
    new DAY6().run()
    console.timeEnd('AOC2026');
  }
}

Main.run();