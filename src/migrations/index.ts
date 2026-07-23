import * as migration_20260723_005925 from "./20260723_005925";
import * as migration_20260723_065200 from "./20260723_065200";
import * as migration_20260723_065732 from "./20260723_065732";

export const migrations = [
  {
    up: migration_20260723_005925.up,
    down: migration_20260723_005925.down,
    name: "20260723_005925",
  },
  {
    up: migration_20260723_065200.up,
    down: migration_20260723_065200.down,
    name: "20260723_065200",
  },
  {
    up: migration_20260723_065732.up,
    down: migration_20260723_065732.down,
    name: "20260723_065732",
  },
];
