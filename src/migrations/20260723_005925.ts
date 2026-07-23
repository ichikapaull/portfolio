import { MigrateUpArgs, MigrateDownArgs, sql } from "@payloadcms/db-postgres";

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('en', 'tr');
  CREATE TYPE "public"."enum_users_role" AS ENUM('admin');
  CREATE TYPE "public"."enum_projects_capabilities" AS ENUM('ai', 'automation', 'web-products', 'digital-systems');
  CREATE TYPE "public"."enum_projects_ready_locales" AS ENUM('en', 'tr');
  CREATE TYPE "public"."enum_projects_project_stage" AS ENUM('in-development', 'ongoing', 'completed', 'paused', 'company');
  CREATE TYPE "public"."enum_projects_visual_treatment" AS ENUM('graphite', 'mentora', 'stackon', 'signal', 'steel', 'vault');
  CREATE TYPE "public"."enum_projects_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_version_capabilities" AS ENUM('ai', 'automation', 'web-products', 'digital-systems');
  CREATE TYPE "public"."enum__projects_v_version_ready_locales" AS ENUM('en', 'tr');
  CREATE TYPE "public"."enum__projects_v_version_project_stage" AS ENUM('in-development', 'ongoing', 'completed', 'paused', 'company');
  CREATE TYPE "public"."enum__projects_v_version_visual_treatment" AS ENUM('graphite', 'mentora', 'stackon', 'signal', 'steel', 'vault');
  CREATE TYPE "public"."enum__projects_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__projects_v_published_locale" AS ENUM('en', 'tr');
  CREATE TYPE "public"."enum_posts_ready_locales" AS ENUM('en', 'tr');
  CREATE TYPE "public"."enum_posts_content_type" AS ENUM('article', 'essay', 'tutorial', 'case-study', 'personal-note', 'build-log');
  CREATE TYPE "public"."enum_posts_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_version_ready_locales" AS ENUM('en', 'tr');
  CREATE TYPE "public"."enum__posts_v_version_content_type" AS ENUM('article', 'essay', 'tutorial', 'case-study', 'personal-note', 'build-log');
  CREATE TYPE "public"."enum__posts_v_version_status" AS ENUM('draft', 'published');
  CREATE TYPE "public"."enum__posts_v_published_locale" AS ENUM('en', 'tr');
  CREATE TYPE "public"."enum_comments_locale" AS ENUM('en', 'tr');
  CREATE TYPE "public"."enum_comments_status" AS ENUM('pending', 'approved', 'rejected', 'spam');
  CREATE TYPE "public"."enum_services_ready_locales" AS ENUM('en', 'tr');
  CREATE TYPE "public"."enum_services_entry_kind" AS ENUM('service', 'engagement-model');
  CREATE TYPE "public"."enum__services_v_version_ready_locales" AS ENUM('en', 'tr');
  CREATE TYPE "public"."enum__services_v_version_entry_kind" AS ENUM('service', 'engagement-model');
  CREATE TYPE "public"."enum_experience_entries_entry_type" AS ENUM('work', 'internship', 'product');
  CREATE TYPE "public"."enum__experience_entries_v_version_entry_type" AS ENUM('work', 'internship', 'product');
  CREATE TYPE "public"."enum_now_updates_ready_locales" AS ENUM('en', 'tr');
  CREATE TYPE "public"."enum__now_updates_v_version_ready_locales" AS ENUM('en', 'tr');
  CREATE TYPE "public"."enum_uses_entries_ready_locales" AS ENUM('en', 'tr');
  CREATE TYPE "public"."enum_uses_entries_category" AS ENUM('hardware', 'operating-systems', 'editor', 'terminal', 'development', 'ai-tools', 'applications');
  CREATE TYPE "public"."enum__uses_entries_v_version_ready_locales" AS ENUM('en', 'tr');
  CREATE TYPE "public"."enum__uses_entries_v_version_category" AS ENUM('hardware', 'operating-systems', 'editor', 'terminal', 'development', 'ai-tools', 'applications');
  CREATE TYPE "public"."enum_payload_jobs_log_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_payload_jobs_log_state" AS ENUM('failed', 'succeeded');
  CREATE TYPE "public"."enum_payload_jobs_task_slug" AS ENUM('inline', 'schedulePublish');
  CREATE TYPE "public"."enum_navigation_settings_primary_route" AS ENUM('home', 'projects', 'services', 'writing', 'about', 'now', 'resume', 'uses', 'stackon', 'contact', 'privacy', 'comment-policy');
  CREATE TYPE "public"."enum_navigation_settings_secondary_route" AS ENUM('home', 'projects', 'services', 'writing', 'about', 'now', 'resume', 'uses', 'stackon', 'contact', 'privacy', 'comment-policy');
  CREATE TYPE "public"."enum__navigation_settings_v_version_primary_route" AS ENUM('home', 'projects', 'services', 'writing', 'about', 'now', 'resume', 'uses', 'stackon', 'contact', 'privacy', 'comment-policy');
  CREATE TYPE "public"."enum__navigation_settings_v_version_secondary_route" AS ENUM('home', 'projects', 'services', 'writing', 'about', 'now', 'resume', 'uses', 'stackon', 'contact', 'privacy', 'comment-policy');
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"role" "enum_users_role" DEFAULT 'admin' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"credit" varchar,
  	"public" boolean DEFAULT false NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric,
  	"sizes_card_url" varchar,
  	"sizes_card_width" numeric,
  	"sizes_card_height" numeric,
  	"sizes_card_mime_type" varchar,
  	"sizes_card_filesize" numeric,
  	"sizes_card_filename" varchar,
  	"sizes_reading_url" varchar,
  	"sizes_reading_width" numeric,
  	"sizes_reading_height" numeric,
  	"sizes_reading_mime_type" varchar,
  	"sizes_reading_filesize" numeric,
  	"sizes_reading_filename" varchar,
  	"sizes_social_url" varchar,
  	"sizes_social_width" numeric,
  	"sizes_social_height" numeric,
  	"sizes_social_mime_type" varchar,
  	"sizes_social_filesize" numeric,
  	"sizes_social_filename" varchar
  );
  
  CREATE TABLE "media_locales" (
  	"alt" varchar NOT NULL,
  	"caption" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "projects_evidence" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"verification_note" varchar
  );
  
  CREATE TABLE "projects_evidence_locales" (
  	"label" varchar,
  	"context" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects_capabilities" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_projects_capabilities",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "projects_stack" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"technology" varchar
  );
  
  CREATE TABLE "projects_ready_locales" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_projects_ready_locales",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "projects_missing_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "projects_missing_items_locales" (
  	"item" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "projects" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"project_stage" "enum_projects_project_stage",
  	"start_date" timestamp(3) with time zone,
  	"completion_date" timestamp(3) with time zone,
  	"repository_url" varchar,
  	"live_url" varchar,
  	"private_repository" boolean DEFAULT false,
  	"featured" boolean DEFAULT false,
  	"display_order" numeric DEFAULT 100,
  	"visual_treatment" "enum_projects_visual_treatment" DEFAULT 'graphite',
  	"cover_id" integer,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_projects_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "projects_locales" (
  	"title" varchar,
  	"short_summary" varchar,
  	"long_summary" varchar,
  	"role" varchar,
  	"problem" jsonb,
  	"context" jsonb,
  	"research" jsonb,
  	"solution" jsonb,
  	"product_decisions" jsonb,
  	"design_decisions" jsonb,
  	"technical_architecture" jsonb,
  	"challenges" jsonb,
  	"lessons" jsonb,
  	"future_plans" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "projects_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"posts_id" integer,
  	"services_id" integer
  );
  
  CREATE TABLE "_projects_v_version_evidence" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"value" varchar,
  	"verification_note" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_evidence_locales" (
  	"label" varchar,
  	"context" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_version_capabilities" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__projects_v_version_capabilities",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_projects_v_version_stack" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"technology" varchar,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_ready_locales" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__projects_v_version_ready_locales",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_projects_v_version_missing_items" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_projects_v_version_missing_items_locales" (
  	"item" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_project_stage" "enum__projects_v_version_project_stage",
  	"version_start_date" timestamp(3) with time zone,
  	"version_completion_date" timestamp(3) with time zone,
  	"version_repository_url" varchar,
  	"version_live_url" varchar,
  	"version_private_repository" boolean DEFAULT false,
  	"version_featured" boolean DEFAULT false,
  	"version_display_order" numeric DEFAULT 100,
  	"version_visual_treatment" "enum__projects_v_version_visual_treatment" DEFAULT 'graphite',
  	"version_cover_id" integer,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__projects_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__projects_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_projects_v_locales" (
  	"version_title" varchar,
  	"version_short_summary" varchar,
  	"version_long_summary" varchar,
  	"version_role" varchar,
  	"version_problem" jsonb,
  	"version_context" jsonb,
  	"version_research" jsonb,
  	"version_solution" jsonb,
  	"version_product_decisions" jsonb,
  	"version_design_decisions" jsonb,
  	"version_technical_architecture" jsonb,
  	"version_challenges" jsonb,
  	"version_lessons" jsonb,
  	"version_future_plans" jsonb,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_projects_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"media_id" integer,
  	"posts_id" integer,
  	"services_id" integer
  );
  
  CREATE TABLE "posts_ready_locales" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_posts_ready_locales",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar,
  	"content_type" "enum_posts_content_type",
  	"category_id" integer,
  	"cover_id" integer,
  	"published_at" timestamp(3) with time zone,
  	"substantively_updated_at" timestamp(3) with time zone,
  	"reading_minutes" numeric,
  	"comments_enabled" boolean DEFAULT true,
  	"seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"_status" "enum_posts_status" DEFAULT 'draft'
  );
  
  CREATE TABLE "posts_locales" (
  	"title" varchar,
  	"excerpt" varchar,
  	"body" jsonb,
  	"seo_title" varchar,
  	"seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "posts_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tags_id" integer,
  	"projects_id" integer,
  	"services_id" integer
  );
  
  CREATE TABLE "_posts_v_version_ready_locales" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__posts_v_version_ready_locales",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_posts_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar,
  	"version_content_type" "enum__posts_v_version_content_type",
  	"version_category_id" integer,
  	"version_cover_id" integer,
  	"version_published_at" timestamp(3) with time zone,
  	"version_substantively_updated_at" timestamp(3) with time zone,
  	"version_reading_minutes" numeric,
  	"version_comments_enabled" boolean DEFAULT true,
  	"version_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"version__status" "enum__posts_v_version_status" DEFAULT 'draft',
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"snapshot" boolean,
  	"published_locale" "enum__posts_v_published_locale",
  	"latest" boolean,
  	"autosave" boolean
  );
  
  CREATE TABLE "_posts_v_locales" (
  	"version_title" varchar,
  	"version_excerpt" varchar,
  	"version_body" jsonb,
  	"version_seo_title" varchar,
  	"version_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_posts_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"tags_id" integer,
  	"projects_id" integer,
  	"services_id" integer
  );
  
  CREATE TABLE "categories" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar NOT NULL,
  	"order" numeric DEFAULT 100 NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "categories_locales" (
  	"label" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "tags" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "tags_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "comments" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"post_id" integer NOT NULL,
  	"display_name" varchar NOT NULL,
  	"body" varchar NOT NULL,
  	"locale" "enum_comments_locale" NOT NULL,
  	"status" "enum_comments_status" DEFAULT 'pending' NOT NULL,
  	"abuse_digest" varchar,
  	"abuse_digest_version" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "services_ideal_for" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar NOT NULL
  );
  
  CREATE TABLE "services_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"item" varchar NOT NULL
  );
  
  CREATE TABLE "services_ready_locales" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_services_ready_locales",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"slug" varchar NOT NULL,
  	"entry_kind" "enum_services_entry_kind" DEFAULT 'service' NOT NULL,
  	"enabled" boolean DEFAULT false,
  	"order" numeric DEFAULT 100 NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "services_locales" (
  	"name" varchar NOT NULL,
  	"summary" varchar NOT NULL,
  	"detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "services_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"projects_id" integer
  );
  
  CREATE TABLE "_services_v_version_ideal_for" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_deliverables" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"item" varchar NOT NULL,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_services_v_version_ready_locales" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__services_v_version_ready_locales",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_services_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_slug" varchar NOT NULL,
  	"version_entry_kind" "enum__services_v_version_entry_kind" DEFAULT 'service' NOT NULL,
  	"version_enabled" boolean DEFAULT false,
  	"version_order" numeric DEFAULT 100 NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_services_v_locales" (
  	"version_name" varchar NOT NULL,
  	"version_summary" varchar NOT NULL,
  	"version_detail" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_services_v_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"projects_id" integer
  );
  
  CREATE TABLE "experience_entries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"organization" varchar NOT NULL,
  	"start_date" timestamp(3) with time zone,
  	"end_date" timestamp(3) with time zone,
  	"location" varchar,
  	"entry_type" "enum_experience_entries_entry_type" NOT NULL,
  	"order" numeric DEFAULT 100 NOT NULL,
  	"public" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "experience_entries_locales" (
  	"title" varchar NOT NULL,
  	"summary" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_experience_entries_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_organization" varchar NOT NULL,
  	"version_start_date" timestamp(3) with time zone,
  	"version_end_date" timestamp(3) with time zone,
  	"version_location" varchar,
  	"version_entry_type" "enum__experience_entries_v_version_entry_type" NOT NULL,
  	"version_order" numeric DEFAULT 100 NOT NULL,
  	"version_public" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_experience_entries_v_locales" (
  	"version_title" varchar NOT NULL,
  	"version_summary" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "now_updates_ready_locales" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_now_updates_ready_locales",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "now_updates" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"label" varchar DEFAULT 'Current update' NOT NULL,
  	"city" varchar NOT NULL,
  	"active" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "now_updates_locales" (
  	"building" varchar NOT NULL,
  	"learning" varchar,
  	"reading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_now_updates_v_version_ready_locales" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__now_updates_v_version_ready_locales",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_now_updates_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_label" varchar DEFAULT 'Current update' NOT NULL,
  	"version_city" varchar NOT NULL,
  	"version_active" boolean DEFAULT false,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_now_updates_v_locales" (
  	"version_building" varchar NOT NULL,
  	"version_learning" varchar,
  	"version_reading" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "uses_entries_ready_locales" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum_uses_entries_ready_locales",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "uses_entries" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"category" "enum_uses_entries_category" NOT NULL,
  	"url" varchar,
  	"enabled" boolean DEFAULT false,
  	"order" numeric DEFAULT 100 NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "uses_entries_locales" (
  	"label" varchar NOT NULL,
  	"description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_uses_entries_v_version_ready_locales" (
  	"order" integer NOT NULL,
  	"parent_id" integer NOT NULL,
  	"value" "enum__uses_entries_v_version_ready_locales",
  	"id" serial PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "_uses_entries_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"parent_id" integer,
  	"version_category" "enum__uses_entries_v_version_category" NOT NULL,
  	"version_url" varchar,
  	"version_enabled" boolean DEFAULT false,
  	"version_order" numeric DEFAULT 100 NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_uses_entries_v_locales" (
  	"version_label" varchar NOT NULL,
  	"version_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_jobs_log" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"executed_at" timestamp(3) with time zone NOT NULL,
  	"completed_at" timestamp(3) with time zone NOT NULL,
  	"task_slug" "enum_payload_jobs_log_task_slug" NOT NULL,
  	"task_i_d" varchar NOT NULL,
  	"input" jsonb,
  	"output" jsonb,
  	"state" "enum_payload_jobs_log_state" NOT NULL,
  	"error" jsonb
  );
  
  CREATE TABLE "payload_jobs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"input" jsonb,
  	"completed_at" timestamp(3) with time zone,
  	"total_tried" numeric DEFAULT 0,
  	"has_error" boolean DEFAULT false,
  	"error" jsonb,
  	"task_slug" "enum_payload_jobs_task_slug",
  	"queue" varchar DEFAULT 'default',
  	"wait_until" timestamp(3) with time zone,
  	"processing" boolean DEFAULT false,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"media_id" integer,
  	"projects_id" integer,
  	"posts_id" integer,
  	"categories_id" integer,
  	"tags_id" integer,
  	"comments_id" integer,
  	"services_id" integer,
  	"experience_entries_id" integer,
  	"now_updates_id" integer,
  	"uses_entries_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"contact_email_display" varchar DEFAULT 'ilyasdal@proton.me',
  	"privacy_contact" varchar DEFAULT 'ilyasdal@proton.me',
  	"github_url" varchar,
  	"linkedin_url" varchar,
  	"upwork_url" varchar,
  	"calendly_url" varchar,
  	"english_resume_id" integer,
  	"turkish_resume_id" integer,
  	"default_seo_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_locales" (
  	"site_title" varchar DEFAULT 'Ilyas Dal' NOT NULL,
  	"positioning" varchar DEFAULT 'Product-Minded Full-Stack Developer' NOT NULL,
  	"specialization" varchar DEFAULT 'AI, Automation, Web Products, and Digital Systems' NOT NULL,
  	"description" varchar,
  	"availability" varchar,
  	"contact_prompt" varchar,
  	"default_seo_title" varchar,
  	"default_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_site_settings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_contact_email_display" varchar DEFAULT 'ilyasdal@proton.me',
  	"version_privacy_contact" varchar DEFAULT 'ilyasdal@proton.me',
  	"version_github_url" varchar,
  	"version_linkedin_url" varchar,
  	"version_upwork_url" varchar,
  	"version_calendly_url" varchar,
  	"version_english_resume_id" integer,
  	"version_turkish_resume_id" integer,
  	"version_default_seo_image_id" integer,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "_site_settings_v_locales" (
  	"version_site_title" varchar DEFAULT 'Ilyas Dal' NOT NULL,
  	"version_positioning" varchar DEFAULT 'Product-Minded Full-Stack Developer' NOT NULL,
  	"version_specialization" varchar DEFAULT 'AI, Automation, Web Products, and Digital Systems' NOT NULL,
  	"version_description" varchar,
  	"version_availability" varchar,
  	"version_contact_prompt" varchar,
  	"version_default_seo_title" varchar,
  	"version_default_seo_description" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "navigation_settings_primary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"route" "enum_navigation_settings_primary_route" NOT NULL,
  	"enabled" boolean DEFAULT true
  );
  
  CREATE TABLE "navigation_settings_primary_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_settings_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"route" "enum_navigation_settings_secondary_route" NOT NULL,
  	"enabled" boolean DEFAULT true
  );
  
  CREATE TABLE "navigation_settings_secondary_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "navigation_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "_navigation_settings_v_version_primary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"route" "enum__navigation_settings_v_version_primary_route" NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_settings_v_version_primary_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_navigation_settings_v_version_secondary" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"route" "enum__navigation_settings_v_version_secondary_route" NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"_uuid" varchar
  );
  
  CREATE TABLE "_navigation_settings_v_version_secondary_locales" (
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "_navigation_settings_v" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"version_updated_at" timestamp(3) with time zone,
  	"version_created_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "media_locales" ADD CONSTRAINT "media_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_evidence" ADD CONSTRAINT "projects_evidence_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_evidence_locales" ADD CONSTRAINT "projects_evidence_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_evidence"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_capabilities" ADD CONSTRAINT "projects_capabilities_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_stack" ADD CONSTRAINT "projects_stack_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_ready_locales" ADD CONSTRAINT "projects_ready_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_missing_items" ADD CONSTRAINT "projects_missing_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_missing_items_locales" ADD CONSTRAINT "projects_missing_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects_missing_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects" ADD CONSTRAINT "projects_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "projects_locales" ADD CONSTRAINT "projects_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "projects_rels" ADD CONSTRAINT "projects_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_evidence" ADD CONSTRAINT "_projects_v_version_evidence_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_evidence_locales" ADD CONSTRAINT "_projects_v_version_evidence_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_version_evidence"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_capabilities" ADD CONSTRAINT "_projects_v_version_capabilities_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_stack" ADD CONSTRAINT "_projects_v_version_stack_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_ready_locales" ADD CONSTRAINT "_projects_v_version_ready_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_missing_items" ADD CONSTRAINT "_projects_v_version_missing_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_version_missing_items_locales" ADD CONSTRAINT "_projects_v_version_missing_items_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v_version_missing_items"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_parent_id_projects_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."projects"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v" ADD CONSTRAINT "_projects_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_projects_v_locales" ADD CONSTRAINT "_projects_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_projects_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_projects_v_rels" ADD CONSTRAINT "_projects_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_ready_locales" ADD CONSTRAINT "posts_ready_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_category_id_categories_id_fk" FOREIGN KEY ("category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_cover_id_media_id_fk" FOREIGN KEY ("cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts" ADD CONSTRAINT "posts_seo_image_id_media_id_fk" FOREIGN KEY ("seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "posts_locales" ADD CONSTRAINT "posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "posts_rels" ADD CONSTRAINT "posts_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_version_ready_locales" ADD CONSTRAINT "_posts_v_version_ready_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_parent_id_posts_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_category_id_categories_id_fk" FOREIGN KEY ("version_category_id") REFERENCES "public"."categories"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_cover_id_media_id_fk" FOREIGN KEY ("version_cover_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v" ADD CONSTRAINT "_posts_v_version_seo_image_id_media_id_fk" FOREIGN KEY ("version_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_posts_v_locales" ADD CONSTRAINT "_posts_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_posts_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_posts_v_rels" ADD CONSTRAINT "_posts_v_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "categories_locales" ADD CONSTRAINT "categories_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "tags_locales" ADD CONSTRAINT "tags_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "comments" ADD CONSTRAINT "comments_post_id_posts_id_fk" FOREIGN KEY ("post_id") REFERENCES "public"."posts"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "services_ideal_for" ADD CONSTRAINT "services_ideal_for_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_deliverables" ADD CONSTRAINT "services_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_ready_locales" ADD CONSTRAINT "services_ready_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_locales" ADD CONSTRAINT "services_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_rels" ADD CONSTRAINT "services_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_ideal_for" ADD CONSTRAINT "_services_v_version_ideal_for_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_deliverables" ADD CONSTRAINT "_services_v_version_deliverables_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_version_ready_locales" ADD CONSTRAINT "_services_v_version_ready_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v" ADD CONSTRAINT "_services_v_parent_id_services_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."services"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_services_v_locales" ADD CONSTRAINT "_services_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_services_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_services_v_rels" ADD CONSTRAINT "_services_v_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "experience_entries_locales" ADD CONSTRAINT "experience_entries_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."experience_entries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_experience_entries_v" ADD CONSTRAINT "_experience_entries_v_parent_id_experience_entries_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."experience_entries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_experience_entries_v_locales" ADD CONSTRAINT "_experience_entries_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_experience_entries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "now_updates_ready_locales" ADD CONSTRAINT "now_updates_ready_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."now_updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "now_updates_locales" ADD CONSTRAINT "now_updates_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."now_updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_now_updates_v_version_ready_locales" ADD CONSTRAINT "_now_updates_v_version_ready_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_now_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_now_updates_v" ADD CONSTRAINT "_now_updates_v_parent_id_now_updates_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."now_updates"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_now_updates_v_locales" ADD CONSTRAINT "_now_updates_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_now_updates_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "uses_entries_ready_locales" ADD CONSTRAINT "uses_entries_ready_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."uses_entries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "uses_entries_locales" ADD CONSTRAINT "uses_entries_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."uses_entries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_uses_entries_v_version_ready_locales" ADD CONSTRAINT "_uses_entries_v_version_ready_locales_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."_uses_entries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_uses_entries_v" ADD CONSTRAINT "_uses_entries_v_parent_id_uses_entries_id_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."uses_entries"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_uses_entries_v_locales" ADD CONSTRAINT "_uses_entries_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_uses_entries_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_jobs_log" ADD CONSTRAINT "payload_jobs_log_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."payload_jobs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_projects_fk" FOREIGN KEY ("projects_id") REFERENCES "public"."projects"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_posts_fk" FOREIGN KEY ("posts_id") REFERENCES "public"."posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_categories_fk" FOREIGN KEY ("categories_id") REFERENCES "public"."categories"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_tags_fk" FOREIGN KEY ("tags_id") REFERENCES "public"."tags"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_comments_fk" FOREIGN KEY ("comments_id") REFERENCES "public"."comments"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_experience_entries_fk" FOREIGN KEY ("experience_entries_id") REFERENCES "public"."experience_entries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_now_updates_fk" FOREIGN KEY ("now_updates_id") REFERENCES "public"."now_updates"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_uses_entries_fk" FOREIGN KEY ("uses_entries_id") REFERENCES "public"."uses_entries"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_english_resume_id_media_id_fk" FOREIGN KEY ("english_resume_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_turkish_resume_id_media_id_fk" FOREIGN KEY ("turkish_resume_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings" ADD CONSTRAINT "site_settings_default_seo_image_id_media_id_fk" FOREIGN KEY ("default_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_site_settings_v" ADD CONSTRAINT "_site_settings_v_version_english_resume_id_media_id_fk" FOREIGN KEY ("version_english_resume_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_settings_v" ADD CONSTRAINT "_site_settings_v_version_turkish_resume_id_media_id_fk" FOREIGN KEY ("version_turkish_resume_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_settings_v" ADD CONSTRAINT "_site_settings_v_version_default_seo_image_id_media_id_fk" FOREIGN KEY ("version_default_seo_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "_site_settings_v_locales" ADD CONSTRAINT "_site_settings_v_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_site_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_settings_primary" ADD CONSTRAINT "navigation_settings_primary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_settings_primary_locales" ADD CONSTRAINT "navigation_settings_primary_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_settings_primary"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_settings_secondary" ADD CONSTRAINT "navigation_settings_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "navigation_settings_secondary_locales" ADD CONSTRAINT "navigation_settings_secondary_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."navigation_settings_secondary"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_settings_v_version_primary" ADD CONSTRAINT "_navigation_settings_v_version_primary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_settings_v_version_primary_locales" ADD CONSTRAINT "_navigation_settings_v_version_primary_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_settings_v_version_primary"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_settings_v_version_secondary" ADD CONSTRAINT "_navigation_settings_v_version_secondary_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_settings_v"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "_navigation_settings_v_version_secondary_locales" ADD CONSTRAINT "_navigation_settings_v_version_secondary_locales_parent_i_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."_navigation_settings_v_version_secondary"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "media_sizes_card_sizes_card_filename_idx" ON "media" USING btree ("sizes_card_filename");
  CREATE INDEX "media_sizes_reading_sizes_reading_filename_idx" ON "media" USING btree ("sizes_reading_filename");
  CREATE INDEX "media_sizes_social_sizes_social_filename_idx" ON "media" USING btree ("sizes_social_filename");
  CREATE UNIQUE INDEX "media_locales_locale_parent_id_unique" ON "media_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_evidence_order_idx" ON "projects_evidence" USING btree ("_order");
  CREATE INDEX "projects_evidence_parent_id_idx" ON "projects_evidence" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_evidence_locales_locale_parent_id_unique" ON "projects_evidence_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_capabilities_order_idx" ON "projects_capabilities" USING btree ("order");
  CREATE INDEX "projects_capabilities_parent_idx" ON "projects_capabilities" USING btree ("parent_id");
  CREATE INDEX "projects_stack_order_idx" ON "projects_stack" USING btree ("_order");
  CREATE INDEX "projects_stack_parent_id_idx" ON "projects_stack" USING btree ("_parent_id");
  CREATE INDEX "projects_ready_locales_order_idx" ON "projects_ready_locales" USING btree ("order");
  CREATE INDEX "projects_ready_locales_parent_idx" ON "projects_ready_locales" USING btree ("parent_id");
  CREATE INDEX "projects_missing_items_order_idx" ON "projects_missing_items" USING btree ("_order");
  CREATE INDEX "projects_missing_items_parent_id_idx" ON "projects_missing_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "projects_missing_items_locales_locale_parent_id_unique" ON "projects_missing_items_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "projects_slug_idx" ON "projects" USING btree ("slug");
  CREATE INDEX "projects_project_stage_idx" ON "projects" USING btree ("project_stage");
  CREATE INDEX "projects_featured_idx" ON "projects" USING btree ("featured");
  CREATE INDEX "projects_display_order_idx" ON "projects" USING btree ("display_order");
  CREATE INDEX "projects_cover_idx" ON "projects" USING btree ("cover_id");
  CREATE INDEX "projects_seo_seo_image_idx" ON "projects" USING btree ("seo_image_id");
  CREATE INDEX "projects_updated_at_idx" ON "projects" USING btree ("updated_at");
  CREATE INDEX "projects_created_at_idx" ON "projects" USING btree ("created_at");
  CREATE INDEX "projects__status_idx" ON "projects" USING btree ("_status");
  CREATE UNIQUE INDEX "projects_locales_locale_parent_id_unique" ON "projects_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "projects_rels_order_idx" ON "projects_rels" USING btree ("order");
  CREATE INDEX "projects_rels_parent_idx" ON "projects_rels" USING btree ("parent_id");
  CREATE INDEX "projects_rels_path_idx" ON "projects_rels" USING btree ("path");
  CREATE INDEX "projects_rels_media_id_idx" ON "projects_rels" USING btree ("media_id");
  CREATE INDEX "projects_rels_posts_id_idx" ON "projects_rels" USING btree ("posts_id");
  CREATE INDEX "projects_rels_services_id_idx" ON "projects_rels" USING btree ("services_id");
  CREATE INDEX "_projects_v_version_evidence_order_idx" ON "_projects_v_version_evidence" USING btree ("_order");
  CREATE INDEX "_projects_v_version_evidence_parent_id_idx" ON "_projects_v_version_evidence" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_projects_v_version_evidence_locales_locale_parent_id_unique" ON "_projects_v_version_evidence_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_version_capabilities_order_idx" ON "_projects_v_version_capabilities" USING btree ("order");
  CREATE INDEX "_projects_v_version_capabilities_parent_idx" ON "_projects_v_version_capabilities" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_stack_order_idx" ON "_projects_v_version_stack" USING btree ("_order");
  CREATE INDEX "_projects_v_version_stack_parent_id_idx" ON "_projects_v_version_stack" USING btree ("_parent_id");
  CREATE INDEX "_projects_v_version_ready_locales_order_idx" ON "_projects_v_version_ready_locales" USING btree ("order");
  CREATE INDEX "_projects_v_version_ready_locales_parent_idx" ON "_projects_v_version_ready_locales" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_missing_items_order_idx" ON "_projects_v_version_missing_items" USING btree ("_order");
  CREATE INDEX "_projects_v_version_missing_items_parent_id_idx" ON "_projects_v_version_missing_items" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_projects_v_version_missing_items_locales_locale_parent_id_u" ON "_projects_v_version_missing_items_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_parent_idx" ON "_projects_v" USING btree ("parent_id");
  CREATE INDEX "_projects_v_version_version_slug_idx" ON "_projects_v" USING btree ("version_slug");
  CREATE INDEX "_projects_v_version_version_project_stage_idx" ON "_projects_v" USING btree ("version_project_stage");
  CREATE INDEX "_projects_v_version_version_featured_idx" ON "_projects_v" USING btree ("version_featured");
  CREATE INDEX "_projects_v_version_version_display_order_idx" ON "_projects_v" USING btree ("version_display_order");
  CREATE INDEX "_projects_v_version_version_cover_idx" ON "_projects_v" USING btree ("version_cover_id");
  CREATE INDEX "_projects_v_version_seo_version_seo_image_idx" ON "_projects_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_projects_v_version_version_updated_at_idx" ON "_projects_v" USING btree ("version_updated_at");
  CREATE INDEX "_projects_v_version_version_created_at_idx" ON "_projects_v" USING btree ("version_created_at");
  CREATE INDEX "_projects_v_version_version__status_idx" ON "_projects_v" USING btree ("version__status");
  CREATE INDEX "_projects_v_created_at_idx" ON "_projects_v" USING btree ("created_at");
  CREATE INDEX "_projects_v_updated_at_idx" ON "_projects_v" USING btree ("updated_at");
  CREATE INDEX "_projects_v_snapshot_idx" ON "_projects_v" USING btree ("snapshot");
  CREATE INDEX "_projects_v_published_locale_idx" ON "_projects_v" USING btree ("published_locale");
  CREATE INDEX "_projects_v_latest_idx" ON "_projects_v" USING btree ("latest");
  CREATE INDEX "_projects_v_autosave_idx" ON "_projects_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_projects_v_locales_locale_parent_id_unique" ON "_projects_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_projects_v_rels_order_idx" ON "_projects_v_rels" USING btree ("order");
  CREATE INDEX "_projects_v_rels_parent_idx" ON "_projects_v_rels" USING btree ("parent_id");
  CREATE INDEX "_projects_v_rels_path_idx" ON "_projects_v_rels" USING btree ("path");
  CREATE INDEX "_projects_v_rels_media_id_idx" ON "_projects_v_rels" USING btree ("media_id");
  CREATE INDEX "_projects_v_rels_posts_id_idx" ON "_projects_v_rels" USING btree ("posts_id");
  CREATE INDEX "_projects_v_rels_services_id_idx" ON "_projects_v_rels" USING btree ("services_id");
  CREATE INDEX "posts_ready_locales_order_idx" ON "posts_ready_locales" USING btree ("order");
  CREATE INDEX "posts_ready_locales_parent_idx" ON "posts_ready_locales" USING btree ("parent_id");
  CREATE UNIQUE INDEX "posts_slug_idx" ON "posts" USING btree ("slug");
  CREATE INDEX "posts_content_type_idx" ON "posts" USING btree ("content_type");
  CREATE INDEX "posts_category_idx" ON "posts" USING btree ("category_id");
  CREATE INDEX "posts_cover_idx" ON "posts" USING btree ("cover_id");
  CREATE INDEX "posts_published_at_idx" ON "posts" USING btree ("published_at");
  CREATE INDEX "posts_seo_seo_image_idx" ON "posts" USING btree ("seo_image_id");
  CREATE INDEX "posts_updated_at_idx" ON "posts" USING btree ("updated_at");
  CREATE INDEX "posts_created_at_idx" ON "posts" USING btree ("created_at");
  CREATE INDEX "posts__status_idx" ON "posts" USING btree ("_status");
  CREATE UNIQUE INDEX "posts_locales_locale_parent_id_unique" ON "posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "posts_rels_order_idx" ON "posts_rels" USING btree ("order");
  CREATE INDEX "posts_rels_parent_idx" ON "posts_rels" USING btree ("parent_id");
  CREATE INDEX "posts_rels_path_idx" ON "posts_rels" USING btree ("path");
  CREATE INDEX "posts_rels_tags_id_idx" ON "posts_rels" USING btree ("tags_id");
  CREATE INDEX "posts_rels_projects_id_idx" ON "posts_rels" USING btree ("projects_id");
  CREATE INDEX "posts_rels_services_id_idx" ON "posts_rels" USING btree ("services_id");
  CREATE INDEX "_posts_v_version_ready_locales_order_idx" ON "_posts_v_version_ready_locales" USING btree ("order");
  CREATE INDEX "_posts_v_version_ready_locales_parent_idx" ON "_posts_v_version_ready_locales" USING btree ("parent_id");
  CREATE INDEX "_posts_v_parent_idx" ON "_posts_v" USING btree ("parent_id");
  CREATE INDEX "_posts_v_version_version_slug_idx" ON "_posts_v" USING btree ("version_slug");
  CREATE INDEX "_posts_v_version_version_content_type_idx" ON "_posts_v" USING btree ("version_content_type");
  CREATE INDEX "_posts_v_version_version_category_idx" ON "_posts_v" USING btree ("version_category_id");
  CREATE INDEX "_posts_v_version_version_cover_idx" ON "_posts_v" USING btree ("version_cover_id");
  CREATE INDEX "_posts_v_version_version_published_at_idx" ON "_posts_v" USING btree ("version_published_at");
  CREATE INDEX "_posts_v_version_seo_version_seo_image_idx" ON "_posts_v" USING btree ("version_seo_image_id");
  CREATE INDEX "_posts_v_version_version_updated_at_idx" ON "_posts_v" USING btree ("version_updated_at");
  CREATE INDEX "_posts_v_version_version_created_at_idx" ON "_posts_v" USING btree ("version_created_at");
  CREATE INDEX "_posts_v_version_version__status_idx" ON "_posts_v" USING btree ("version__status");
  CREATE INDEX "_posts_v_created_at_idx" ON "_posts_v" USING btree ("created_at");
  CREATE INDEX "_posts_v_updated_at_idx" ON "_posts_v" USING btree ("updated_at");
  CREATE INDEX "_posts_v_snapshot_idx" ON "_posts_v" USING btree ("snapshot");
  CREATE INDEX "_posts_v_published_locale_idx" ON "_posts_v" USING btree ("published_locale");
  CREATE INDEX "_posts_v_latest_idx" ON "_posts_v" USING btree ("latest");
  CREATE INDEX "_posts_v_autosave_idx" ON "_posts_v" USING btree ("autosave");
  CREATE UNIQUE INDEX "_posts_v_locales_locale_parent_id_unique" ON "_posts_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_posts_v_rels_order_idx" ON "_posts_v_rels" USING btree ("order");
  CREATE INDEX "_posts_v_rels_parent_idx" ON "_posts_v_rels" USING btree ("parent_id");
  CREATE INDEX "_posts_v_rels_path_idx" ON "_posts_v_rels" USING btree ("path");
  CREATE INDEX "_posts_v_rels_tags_id_idx" ON "_posts_v_rels" USING btree ("tags_id");
  CREATE INDEX "_posts_v_rels_projects_id_idx" ON "_posts_v_rels" USING btree ("projects_id");
  CREATE INDEX "_posts_v_rels_services_id_idx" ON "_posts_v_rels" USING btree ("services_id");
  CREATE UNIQUE INDEX "categories_slug_idx" ON "categories" USING btree ("slug");
  CREATE INDEX "categories_order_idx" ON "categories" USING btree ("order");
  CREATE INDEX "categories_updated_at_idx" ON "categories" USING btree ("updated_at");
  CREATE INDEX "categories_created_at_idx" ON "categories" USING btree ("created_at");
  CREATE UNIQUE INDEX "categories_locales_locale_parent_id_unique" ON "categories_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "tags_slug_idx" ON "tags" USING btree ("slug");
  CREATE INDEX "tags_updated_at_idx" ON "tags" USING btree ("updated_at");
  CREATE INDEX "tags_created_at_idx" ON "tags" USING btree ("created_at");
  CREATE UNIQUE INDEX "tags_locales_locale_parent_id_unique" ON "tags_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "comments_post_idx" ON "comments" USING btree ("post_id");
  CREATE INDEX "comments_locale_idx" ON "comments" USING btree ("locale");
  CREATE INDEX "comments_status_idx" ON "comments" USING btree ("status");
  CREATE INDEX "comments_updated_at_idx" ON "comments" USING btree ("updated_at");
  CREATE INDEX "comments_created_at_idx" ON "comments" USING btree ("created_at");
  CREATE INDEX "services_ideal_for_order_idx" ON "services_ideal_for" USING btree ("_order");
  CREATE INDEX "services_ideal_for_parent_id_idx" ON "services_ideal_for" USING btree ("_parent_id");
  CREATE INDEX "services_ideal_for_locale_idx" ON "services_ideal_for" USING btree ("_locale");
  CREATE INDEX "services_deliverables_order_idx" ON "services_deliverables" USING btree ("_order");
  CREATE INDEX "services_deliverables_parent_id_idx" ON "services_deliverables" USING btree ("_parent_id");
  CREATE INDEX "services_deliverables_locale_idx" ON "services_deliverables" USING btree ("_locale");
  CREATE INDEX "services_ready_locales_order_idx" ON "services_ready_locales" USING btree ("order");
  CREATE INDEX "services_ready_locales_parent_idx" ON "services_ready_locales" USING btree ("parent_id");
  CREATE UNIQUE INDEX "services_slug_idx" ON "services" USING btree ("slug");
  CREATE INDEX "services_entry_kind_idx" ON "services" USING btree ("entry_kind");
  CREATE INDEX "services_enabled_idx" ON "services" USING btree ("enabled");
  CREATE INDEX "services_order_idx" ON "services" USING btree ("order");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE UNIQUE INDEX "services_locales_locale_parent_id_unique" ON "services_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_rels_order_idx" ON "services_rels" USING btree ("order");
  CREATE INDEX "services_rels_parent_idx" ON "services_rels" USING btree ("parent_id");
  CREATE INDEX "services_rels_path_idx" ON "services_rels" USING btree ("path");
  CREATE INDEX "services_rels_projects_id_idx" ON "services_rels" USING btree ("projects_id");
  CREATE INDEX "_services_v_version_ideal_for_order_idx" ON "_services_v_version_ideal_for" USING btree ("_order");
  CREATE INDEX "_services_v_version_ideal_for_parent_id_idx" ON "_services_v_version_ideal_for" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_ideal_for_locale_idx" ON "_services_v_version_ideal_for" USING btree ("_locale");
  CREATE INDEX "_services_v_version_deliverables_order_idx" ON "_services_v_version_deliverables" USING btree ("_order");
  CREATE INDEX "_services_v_version_deliverables_parent_id_idx" ON "_services_v_version_deliverables" USING btree ("_parent_id");
  CREATE INDEX "_services_v_version_deliverables_locale_idx" ON "_services_v_version_deliverables" USING btree ("_locale");
  CREATE INDEX "_services_v_version_ready_locales_order_idx" ON "_services_v_version_ready_locales" USING btree ("order");
  CREATE INDEX "_services_v_version_ready_locales_parent_idx" ON "_services_v_version_ready_locales" USING btree ("parent_id");
  CREATE INDEX "_services_v_parent_idx" ON "_services_v" USING btree ("parent_id");
  CREATE INDEX "_services_v_version_version_slug_idx" ON "_services_v" USING btree ("version_slug");
  CREATE INDEX "_services_v_version_version_entry_kind_idx" ON "_services_v" USING btree ("version_entry_kind");
  CREATE INDEX "_services_v_version_version_enabled_idx" ON "_services_v" USING btree ("version_enabled");
  CREATE INDEX "_services_v_version_version_order_idx" ON "_services_v" USING btree ("version_order");
  CREATE INDEX "_services_v_version_version_updated_at_idx" ON "_services_v" USING btree ("version_updated_at");
  CREATE INDEX "_services_v_version_version_created_at_idx" ON "_services_v" USING btree ("version_created_at");
  CREATE INDEX "_services_v_created_at_idx" ON "_services_v" USING btree ("created_at");
  CREATE INDEX "_services_v_updated_at_idx" ON "_services_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_services_v_locales_locale_parent_id_unique" ON "_services_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_services_v_rels_order_idx" ON "_services_v_rels" USING btree ("order");
  CREATE INDEX "_services_v_rels_parent_idx" ON "_services_v_rels" USING btree ("parent_id");
  CREATE INDEX "_services_v_rels_path_idx" ON "_services_v_rels" USING btree ("path");
  CREATE INDEX "_services_v_rels_projects_id_idx" ON "_services_v_rels" USING btree ("projects_id");
  CREATE INDEX "experience_entries_public_idx" ON "experience_entries" USING btree ("public");
  CREATE INDEX "experience_entries_updated_at_idx" ON "experience_entries" USING btree ("updated_at");
  CREATE INDEX "experience_entries_created_at_idx" ON "experience_entries" USING btree ("created_at");
  CREATE UNIQUE INDEX "experience_entries_locales_locale_parent_id_unique" ON "experience_entries_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_experience_entries_v_parent_idx" ON "_experience_entries_v" USING btree ("parent_id");
  CREATE INDEX "_experience_entries_v_version_version_public_idx" ON "_experience_entries_v" USING btree ("version_public");
  CREATE INDEX "_experience_entries_v_version_version_updated_at_idx" ON "_experience_entries_v" USING btree ("version_updated_at");
  CREATE INDEX "_experience_entries_v_version_version_created_at_idx" ON "_experience_entries_v" USING btree ("version_created_at");
  CREATE INDEX "_experience_entries_v_created_at_idx" ON "_experience_entries_v" USING btree ("created_at");
  CREATE INDEX "_experience_entries_v_updated_at_idx" ON "_experience_entries_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_experience_entries_v_locales_locale_parent_id_unique" ON "_experience_entries_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "now_updates_ready_locales_order_idx" ON "now_updates_ready_locales" USING btree ("order");
  CREATE INDEX "now_updates_ready_locales_parent_idx" ON "now_updates_ready_locales" USING btree ("parent_id");
  CREATE INDEX "now_updates_active_idx" ON "now_updates" USING btree ("active");
  CREATE INDEX "now_updates_updated_at_idx" ON "now_updates" USING btree ("updated_at");
  CREATE INDEX "now_updates_created_at_idx" ON "now_updates" USING btree ("created_at");
  CREATE UNIQUE INDEX "now_updates_locales_locale_parent_id_unique" ON "now_updates_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_now_updates_v_version_ready_locales_order_idx" ON "_now_updates_v_version_ready_locales" USING btree ("order");
  CREATE INDEX "_now_updates_v_version_ready_locales_parent_idx" ON "_now_updates_v_version_ready_locales" USING btree ("parent_id");
  CREATE INDEX "_now_updates_v_parent_idx" ON "_now_updates_v" USING btree ("parent_id");
  CREATE INDEX "_now_updates_v_version_version_active_idx" ON "_now_updates_v" USING btree ("version_active");
  CREATE INDEX "_now_updates_v_version_version_updated_at_idx" ON "_now_updates_v" USING btree ("version_updated_at");
  CREATE INDEX "_now_updates_v_version_version_created_at_idx" ON "_now_updates_v" USING btree ("version_created_at");
  CREATE INDEX "_now_updates_v_created_at_idx" ON "_now_updates_v" USING btree ("created_at");
  CREATE INDEX "_now_updates_v_updated_at_idx" ON "_now_updates_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_now_updates_v_locales_locale_parent_id_unique" ON "_now_updates_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "uses_entries_ready_locales_order_idx" ON "uses_entries_ready_locales" USING btree ("order");
  CREATE INDEX "uses_entries_ready_locales_parent_idx" ON "uses_entries_ready_locales" USING btree ("parent_id");
  CREATE INDEX "uses_entries_category_idx" ON "uses_entries" USING btree ("category");
  CREATE INDEX "uses_entries_enabled_idx" ON "uses_entries" USING btree ("enabled");
  CREATE INDEX "uses_entries_updated_at_idx" ON "uses_entries" USING btree ("updated_at");
  CREATE INDEX "uses_entries_created_at_idx" ON "uses_entries" USING btree ("created_at");
  CREATE UNIQUE INDEX "uses_entries_locales_locale_parent_id_unique" ON "uses_entries_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_uses_entries_v_version_ready_locales_order_idx" ON "_uses_entries_v_version_ready_locales" USING btree ("order");
  CREATE INDEX "_uses_entries_v_version_ready_locales_parent_idx" ON "_uses_entries_v_version_ready_locales" USING btree ("parent_id");
  CREATE INDEX "_uses_entries_v_parent_idx" ON "_uses_entries_v" USING btree ("parent_id");
  CREATE INDEX "_uses_entries_v_version_version_category_idx" ON "_uses_entries_v" USING btree ("version_category");
  CREATE INDEX "_uses_entries_v_version_version_enabled_idx" ON "_uses_entries_v" USING btree ("version_enabled");
  CREATE INDEX "_uses_entries_v_version_version_updated_at_idx" ON "_uses_entries_v" USING btree ("version_updated_at");
  CREATE INDEX "_uses_entries_v_version_version_created_at_idx" ON "_uses_entries_v" USING btree ("version_created_at");
  CREATE INDEX "_uses_entries_v_created_at_idx" ON "_uses_entries_v" USING btree ("created_at");
  CREATE INDEX "_uses_entries_v_updated_at_idx" ON "_uses_entries_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_uses_entries_v_locales_locale_parent_id_unique" ON "_uses_entries_v_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_jobs_log_order_idx" ON "payload_jobs_log" USING btree ("_order");
  CREATE INDEX "payload_jobs_log_parent_id_idx" ON "payload_jobs_log" USING btree ("_parent_id");
  CREATE INDEX "payload_jobs_completed_at_idx" ON "payload_jobs" USING btree ("completed_at");
  CREATE INDEX "payload_jobs_total_tried_idx" ON "payload_jobs" USING btree ("total_tried");
  CREATE INDEX "payload_jobs_has_error_idx" ON "payload_jobs" USING btree ("has_error");
  CREATE INDEX "payload_jobs_task_slug_idx" ON "payload_jobs" USING btree ("task_slug");
  CREATE INDEX "payload_jobs_queue_idx" ON "payload_jobs" USING btree ("queue");
  CREATE INDEX "payload_jobs_wait_until_idx" ON "payload_jobs" USING btree ("wait_until");
  CREATE INDEX "payload_jobs_processing_idx" ON "payload_jobs" USING btree ("processing");
  CREATE INDEX "payload_jobs_updated_at_idx" ON "payload_jobs" USING btree ("updated_at");
  CREATE INDEX "payload_jobs_created_at_idx" ON "payload_jobs" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_projects_id_idx" ON "payload_locked_documents_rels" USING btree ("projects_id");
  CREATE INDEX "payload_locked_documents_rels_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("posts_id");
  CREATE INDEX "payload_locked_documents_rels_categories_id_idx" ON "payload_locked_documents_rels" USING btree ("categories_id");
  CREATE INDEX "payload_locked_documents_rels_tags_id_idx" ON "payload_locked_documents_rels" USING btree ("tags_id");
  CREATE INDEX "payload_locked_documents_rels_comments_id_idx" ON "payload_locked_documents_rels" USING btree ("comments_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_experience_entries_id_idx" ON "payload_locked_documents_rels" USING btree ("experience_entries_id");
  CREATE INDEX "payload_locked_documents_rels_now_updates_id_idx" ON "payload_locked_documents_rels" USING btree ("now_updates_id");
  CREATE INDEX "payload_locked_documents_rels_uses_entries_id_idx" ON "payload_locked_documents_rels" USING btree ("uses_entries_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE INDEX "site_settings_english_resume_idx" ON "site_settings" USING btree ("english_resume_id");
  CREATE INDEX "site_settings_turkish_resume_idx" ON "site_settings" USING btree ("turkish_resume_id");
  CREATE INDEX "site_settings_default_seo_default_seo_image_idx" ON "site_settings" USING btree ("default_seo_image_id");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_site_settings_v_version_version_english_resume_idx" ON "_site_settings_v" USING btree ("version_english_resume_id");
  CREATE INDEX "_site_settings_v_version_version_turkish_resume_idx" ON "_site_settings_v" USING btree ("version_turkish_resume_id");
  CREATE INDEX "_site_settings_v_version_default_seo_version_default_seo_idx" ON "_site_settings_v" USING btree ("version_default_seo_image_id");
  CREATE INDEX "_site_settings_v_created_at_idx" ON "_site_settings_v" USING btree ("created_at");
  CREATE INDEX "_site_settings_v_updated_at_idx" ON "_site_settings_v" USING btree ("updated_at");
  CREATE UNIQUE INDEX "_site_settings_v_locales_locale_parent_id_unique" ON "_site_settings_v_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_settings_primary_order_idx" ON "navigation_settings_primary" USING btree ("_order");
  CREATE INDEX "navigation_settings_primary_parent_id_idx" ON "navigation_settings_primary" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_settings_primary_locales_locale_parent_id_unique" ON "navigation_settings_primary_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "navigation_settings_secondary_order_idx" ON "navigation_settings_secondary" USING btree ("_order");
  CREATE INDEX "navigation_settings_secondary_parent_id_idx" ON "navigation_settings_secondary" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "navigation_settings_secondary_locales_locale_parent_id_uniqu" ON "navigation_settings_secondary_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_navigation_settings_v_version_primary_order_idx" ON "_navigation_settings_v_version_primary" USING btree ("_order");
  CREATE INDEX "_navigation_settings_v_version_primary_parent_id_idx" ON "_navigation_settings_v_version_primary" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_navigation_settings_v_version_primary_locales_locale_parent" ON "_navigation_settings_v_version_primary_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_navigation_settings_v_version_secondary_order_idx" ON "_navigation_settings_v_version_secondary" USING btree ("_order");
  CREATE INDEX "_navigation_settings_v_version_secondary_parent_id_idx" ON "_navigation_settings_v_version_secondary" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "_navigation_settings_v_version_secondary_locales_locale_pare" ON "_navigation_settings_v_version_secondary_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "_navigation_settings_v_created_at_idx" ON "_navigation_settings_v" USING btree ("created_at");
  CREATE INDEX "_navigation_settings_v_updated_at_idx" ON "_navigation_settings_v" USING btree ("updated_at");`);
}

export async function down({
  db,
  payload,
  req,
}: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "media_locales" CASCADE;
  DROP TABLE "projects_evidence" CASCADE;
  DROP TABLE "projects_evidence_locales" CASCADE;
  DROP TABLE "projects_capabilities" CASCADE;
  DROP TABLE "projects_stack" CASCADE;
  DROP TABLE "projects_ready_locales" CASCADE;
  DROP TABLE "projects_missing_items" CASCADE;
  DROP TABLE "projects_missing_items_locales" CASCADE;
  DROP TABLE "projects" CASCADE;
  DROP TABLE "projects_locales" CASCADE;
  DROP TABLE "projects_rels" CASCADE;
  DROP TABLE "_projects_v_version_evidence" CASCADE;
  DROP TABLE "_projects_v_version_evidence_locales" CASCADE;
  DROP TABLE "_projects_v_version_capabilities" CASCADE;
  DROP TABLE "_projects_v_version_stack" CASCADE;
  DROP TABLE "_projects_v_version_ready_locales" CASCADE;
  DROP TABLE "_projects_v_version_missing_items" CASCADE;
  DROP TABLE "_projects_v_version_missing_items_locales" CASCADE;
  DROP TABLE "_projects_v" CASCADE;
  DROP TABLE "_projects_v_locales" CASCADE;
  DROP TABLE "_projects_v_rels" CASCADE;
  DROP TABLE "posts_ready_locales" CASCADE;
  DROP TABLE "posts" CASCADE;
  DROP TABLE "posts_locales" CASCADE;
  DROP TABLE "posts_rels" CASCADE;
  DROP TABLE "_posts_v_version_ready_locales" CASCADE;
  DROP TABLE "_posts_v" CASCADE;
  DROP TABLE "_posts_v_locales" CASCADE;
  DROP TABLE "_posts_v_rels" CASCADE;
  DROP TABLE "categories" CASCADE;
  DROP TABLE "categories_locales" CASCADE;
  DROP TABLE "tags" CASCADE;
  DROP TABLE "tags_locales" CASCADE;
  DROP TABLE "comments" CASCADE;
  DROP TABLE "services_ideal_for" CASCADE;
  DROP TABLE "services_deliverables" CASCADE;
  DROP TABLE "services_ready_locales" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "services_locales" CASCADE;
  DROP TABLE "services_rels" CASCADE;
  DROP TABLE "_services_v_version_ideal_for" CASCADE;
  DROP TABLE "_services_v_version_deliverables" CASCADE;
  DROP TABLE "_services_v_version_ready_locales" CASCADE;
  DROP TABLE "_services_v" CASCADE;
  DROP TABLE "_services_v_locales" CASCADE;
  DROP TABLE "_services_v_rels" CASCADE;
  DROP TABLE "experience_entries" CASCADE;
  DROP TABLE "experience_entries_locales" CASCADE;
  DROP TABLE "_experience_entries_v" CASCADE;
  DROP TABLE "_experience_entries_v_locales" CASCADE;
  DROP TABLE "now_updates_ready_locales" CASCADE;
  DROP TABLE "now_updates" CASCADE;
  DROP TABLE "now_updates_locales" CASCADE;
  DROP TABLE "_now_updates_v_version_ready_locales" CASCADE;
  DROP TABLE "_now_updates_v" CASCADE;
  DROP TABLE "_now_updates_v_locales" CASCADE;
  DROP TABLE "uses_entries_ready_locales" CASCADE;
  DROP TABLE "uses_entries" CASCADE;
  DROP TABLE "uses_entries_locales" CASCADE;
  DROP TABLE "_uses_entries_v_version_ready_locales" CASCADE;
  DROP TABLE "_uses_entries_v" CASCADE;
  DROP TABLE "_uses_entries_v_locales" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_jobs_log" CASCADE;
  DROP TABLE "payload_jobs" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_locales" CASCADE;
  DROP TABLE "_site_settings_v" CASCADE;
  DROP TABLE "_site_settings_v_locales" CASCADE;
  DROP TABLE "navigation_settings_primary" CASCADE;
  DROP TABLE "navigation_settings_primary_locales" CASCADE;
  DROP TABLE "navigation_settings_secondary" CASCADE;
  DROP TABLE "navigation_settings_secondary_locales" CASCADE;
  DROP TABLE "navigation_settings" CASCADE;
  DROP TABLE "_navigation_settings_v_version_primary" CASCADE;
  DROP TABLE "_navigation_settings_v_version_primary_locales" CASCADE;
  DROP TABLE "_navigation_settings_v_version_secondary" CASCADE;
  DROP TABLE "_navigation_settings_v_version_secondary_locales" CASCADE;
  DROP TABLE "_navigation_settings_v" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_users_role";
  DROP TYPE "public"."enum_projects_capabilities";
  DROP TYPE "public"."enum_projects_ready_locales";
  DROP TYPE "public"."enum_projects_project_stage";
  DROP TYPE "public"."enum_projects_visual_treatment";
  DROP TYPE "public"."enum_projects_status";
  DROP TYPE "public"."enum__projects_v_version_capabilities";
  DROP TYPE "public"."enum__projects_v_version_ready_locales";
  DROP TYPE "public"."enum__projects_v_version_project_stage";
  DROP TYPE "public"."enum__projects_v_version_visual_treatment";
  DROP TYPE "public"."enum__projects_v_version_status";
  DROP TYPE "public"."enum__projects_v_published_locale";
  DROP TYPE "public"."enum_posts_ready_locales";
  DROP TYPE "public"."enum_posts_content_type";
  DROP TYPE "public"."enum_posts_status";
  DROP TYPE "public"."enum__posts_v_version_ready_locales";
  DROP TYPE "public"."enum__posts_v_version_content_type";
  DROP TYPE "public"."enum__posts_v_version_status";
  DROP TYPE "public"."enum__posts_v_published_locale";
  DROP TYPE "public"."enum_comments_locale";
  DROP TYPE "public"."enum_comments_status";
  DROP TYPE "public"."enum_services_ready_locales";
  DROP TYPE "public"."enum_services_entry_kind";
  DROP TYPE "public"."enum__services_v_version_ready_locales";
  DROP TYPE "public"."enum__services_v_version_entry_kind";
  DROP TYPE "public"."enum_experience_entries_entry_type";
  DROP TYPE "public"."enum__experience_entries_v_version_entry_type";
  DROP TYPE "public"."enum_now_updates_ready_locales";
  DROP TYPE "public"."enum__now_updates_v_version_ready_locales";
  DROP TYPE "public"."enum_uses_entries_ready_locales";
  DROP TYPE "public"."enum_uses_entries_category";
  DROP TYPE "public"."enum__uses_entries_v_version_ready_locales";
  DROP TYPE "public"."enum__uses_entries_v_version_category";
  DROP TYPE "public"."enum_payload_jobs_log_task_slug";
  DROP TYPE "public"."enum_payload_jobs_log_state";
  DROP TYPE "public"."enum_payload_jobs_task_slug";
  DROP TYPE "public"."enum_navigation_settings_primary_route";
  DROP TYPE "public"."enum_navigation_settings_secondary_route";
  DROP TYPE "public"."enum__navigation_settings_v_version_primary_route";
  DROP TYPE "public"."enum__navigation_settings_v_version_secondary_route";`);
}
