import type { Metadata } from "next";
import Link from "next/link";

import { isEnabledLocale } from "@/lib/i18n/locale";
import { buildMetadata } from "@/lib/seo/metadata";
import type { Locale } from "@/types/content";

type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    locale: isEnabledLocale(locale) ? locale : "en",
    path: "/resume",
    title: "Résumé",
    description:
      "A concise web résumé for Ilyas Dal, product-minded full-stack developer working across AI, automation, web products, and digital systems.",
  });
}

export default async function ResumePage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale };
  return (
    <div className="page-shell resume-page">
      <header className="resume-header">
        <div>
          <span className="eyebrow">Web résumé / Print ready</span>
          <h1>Ilyas Dal</h1>
          <p>Product-Minded Full-Stack Developer</p>
          <small>AI, Automation, Web Products, and Digital Systems</small>
        </div>
        <div className="resume-downloads" aria-label="Résumé downloads">
          <button className="button" type="button" disabled>
            English PDF — file will be added
          </button>
          <button className="button" type="button" disabled>
            Turkish PDF — file will be added
          </button>
          <span className="button" role="note">
            Use your browser’s print command
          </span>
        </div>
      </header>
      <div className="resume-grid">
        <aside>
          <section>
            <h2>Profile</h2>
            <p>
              I build software around real problems—from AI-assisted products
              and business automation to full-stack platforms and
              infrastructure.
            </p>
          </section>
          <section>
            <h2>Core range</h2>
            <ul>
              <li>Product thinking and UX</li>
              <li>React, Next.js, and TypeScript</li>
              <li>Node.js and backend systems</li>
              <li>PostgreSQL and data modeling</li>
              <li>AI integrations and automation</li>
              <li>Linux, Docker, CI, and deployment</li>
            </ul>
          </section>
          <section>
            <h2>Contact</h2>
            <a href="mailto:ilyasdal@proton.me">ilyasdal@proton.me</a>
            <p>Available for selected remote projects and suitable roles.</p>
          </section>
        </aside>
        <div>
          <section>
            <h2>Selected product work</h2>
            <article>
              <h3>Mentora</h3>
              <span>
                Founder, product designer, and full-stack developer · In
                development
              </span>
              <p>
                An AI-supported education platform shaped around student,
                teacher, school, and administrator workflows.
              </p>
            </article>
            <article>
              <h3>StackON</h3>
              <span>Founder and developer</span>
              <p>
                The software company I founded and operate for product
                development and selected client work.
              </p>
            </article>
            <article>
              <h3>QR Menu System</h3>
              <span>Product and full-stack development</span>
              <p>A digital menu system used across 84 restaurants.</p>
            </article>
            <Link href={`/${locale}/projects`}>Read the full case studies</Link>
          </section>
          <section>
            <h2>Experience</h2>
            <article>
              <h3>Systems administration internship</h3>
              <span>Özgür Yazılım A.Ş.</span>
              <p>
                Systems administration experience that contributes to my work
                across Linux, infrastructure, deployment, reliability, and
                application architecture.
              </p>
              <small>
                Dates have not been supplied and are intentionally omitted.
              </small>
            </article>
          </section>
          <section>
            <h2>Technical context</h2>
            <p>
              More than a decade exploring software and technology across web
              development, product design, Linux systems, automation,
              infrastructure, SaaS, and AI-assisted applications. This describes
              a long learning and building path, not a claim of equivalent
              formal employment.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
