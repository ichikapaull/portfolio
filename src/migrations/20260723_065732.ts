import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."enum_experience_entries_ready_locales" AS ENUM('en', 'tr');
  CREATE TYPE "public"."enum__experience_entries_v_version_ready_locales" AS ENUM('en', 'tr');
  CREATE TABLE "experience_entries_ready_locales" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_experience_entries_ready_locales",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_experience_entries_v_version_ready_locales" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__experience_entries_v_version_ready_locales",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  ALTER TABLE "experience_entries_ready_locales" ADD CONSTRAINT "experience_entries_ready_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."experience_entries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_experience_entries_v_version_ready_locales" ADD CONSTRAINT "_experience_entries_v_version_ready_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_experience_entries_v"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "experience_entries_ready_locales_order_idx" ON "experience_entries_ready_locales" USING btree ("order");
  CREATE INDEX "experience_entries_ready_locales_parent_idx" ON "experience_entries_ready_locales" USING btree ("parent_id");
  CREATE INDEX "_experience_entries_v_version_ready_locales_order_idx" ON "_experience_entries_v_version_ready_locales" USING btree ("order");
  CREATE INDEX "_experience_entries_v_version_ready_locales_parent_idx" ON "_experience_entries_v_version_ready_locales" USING btree ("parent_id");`);
}

export async function down({
  db,
  payload,
  req,
}: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "experience_entries_ready_locales" CASCADE;
  DROP TABLE "_experience_entries_v_version_ready_locales" CASCADE;
  DROP TYPE "public"."enum_experience_entries_ready_locales";
  DROP TYPE "public"."enum__experience_entries_v_version_ready_locales";`);
}
