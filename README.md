# Ilyas Dal — Portfolio, Publication, and Freelance Website

A production-shaped Next.js and Payload CMS application for Ilyas Dal: Product-Minded Full-Stack Developer working across AI, automation, web products, and digital systems.

## Local development

```bash
npm install --include=dev
cp .env.example .env.local
npm run dev
```

Repository content is the safe default. To exercise Payload-backed content, start PostgreSQL with `docker compose up -d postgres`, set `DATABASE_URL=postgresql://portfolio:portfolio@127.0.0.1:5433/portfolio`, run `npm run db:migrate`, and opt into the guarded seed with `ALLOW_CMS_SEED=true npm run db:seed`.

## Quality commands

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
npm run start
```

Architecture and product decisions are documented in the root planning files and [docs/adr](docs/adr). Production setup, backups, worker configuration, and Coolify instructions are in [DEPLOYMENT.md](DEPLOYMENT.md).
