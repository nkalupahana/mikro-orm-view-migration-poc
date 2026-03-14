import { Migration } from '@mikro-orm/migrations';

export class Migration20260314170444 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`create table "basic" ("id" serial primary key);`);

    this.addSql(`create view "working_view" as SELECT id FROM basic;`);

    this.addSql(`create view "broken_view" as 
    SELECT 
    *
    FROM basic;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop view if exists "broken_view" cascade;`);
    this.addSql(`drop view if exists "working_view" cascade;`);
    this.addSql(`drop table if exists "basic" cascade;`);
  }

}
