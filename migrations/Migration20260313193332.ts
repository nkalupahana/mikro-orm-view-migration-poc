import { Migration } from '@mikro-orm/migrations';

export class Migration20260313193332 extends Migration {

  override async up(): Promise<void> {
    this.addSql(`drop view if exists \`broken_view\`;`);
    this.addSql(`create view \`broken_view\` as 
    SELECT 
    id, *
    FROM basic;`);
  }

  override async down(): Promise<void> {
    this.addSql(`drop view if exists \`broken_view\`;`);
    this.addSql(`create view \`broken_view\` as SELECT;`);
  }

}
