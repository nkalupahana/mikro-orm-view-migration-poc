import { defineConfig } from '@mikro-orm/sqlite';
import { Basic } from './entities/basic.js';
import { WorkingView } from './entities/working_view.js';
import { BrokenView } from './entities/broken_view.js';
import { SqliteDriver } from '@mikro-orm/sqlite';
import { Migrator } from '@mikro-orm/migrations'

export default defineConfig({
  driver: SqliteDriver,
  dbName: 'sqlite.db',
  entities: [Basic, WorkingView, BrokenView],
  debug: true,
  extensions: [Migrator],
});