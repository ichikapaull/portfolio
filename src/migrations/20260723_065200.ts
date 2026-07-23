import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_projects_project_stage" ADD VALUE 'unspecified';
  ALTER TYPE "public"."enum__projects_v_version_project_stage" ADD VALUE 'unspecified';`);
}

export async function down({
  db,
  payload,
  req,
}: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" ALTER COLUMN "project_stage" SET DATA TYPE text;
  DROP TYPE "public"."enum_projects_project_stage";
  CREATE TYPE "public"."enum_projects_project_stage" AS ENUM('in-development', 'ongoing', 'completed', 'paused', 'company');
  ALTER TABLE "projects" ALTER COLUMN "project_stage" SET DATA TYPE "public"."enum_projects_project_stage" USING "project_stage"::"public"."enum_projects_project_stage";
  ALTER TABLE "_projects_v" ALTER COLUMN "version_project_stage" SET DATA TYPE text;
  DROP TYPE "public"."enum__projects_v_version_project_stage";
  CREATE TYPE "public"."enum__projects_v_version_project_stage" AS ENUM('in-development', 'ongoing', 'completed', 'paused', 'company');
  ALTER TABLE "_projects_v" ALTER COLUMN "version_project_stage" SET DATA TYPE "public"."enum__projects_v_version_project_stage" USING "version_project_stage"::"public"."enum__projects_v_version_project_stage";`);
}
