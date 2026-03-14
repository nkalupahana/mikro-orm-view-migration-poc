import { defineConfig } from "@mikro-orm/postgresql";
import { Basic } from "./entities/basic.js";
import { WorkingView } from "./entities/working_view.js";
import { BrokenView } from "./entities/broken_view.js";
import { PostgreSqlDriver } from "@mikro-orm/postgresql";
import { Migrator } from "@mikro-orm/migrations";

export default defineConfig({
  driver: PostgreSqlDriver,
  entities: [Basic, WorkingView, BrokenView],
  dbName: "example",
  debug: true,
  extensions: [Migrator],
});
