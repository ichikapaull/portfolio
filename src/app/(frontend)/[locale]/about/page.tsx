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
    path: "/about",
    title: "About",
    description:
      "How Ilyas Dal approaches product problems across software, AI, automation, web applications, Linux systems, infrastructure, and entrepreneurship.",
  });
}

export default async function AboutPage({ params }: Props) {
  const { locale } = (await params) as { locale: Locale };
  return (
    <div className="page-shell about-page">
      <header className="page-intro">
        <div>
          <span className="eyebrow">About / How I work</span>
          <h1>I like problems that cross boundaries.</h1>
        </div>
        <div className="page-intro__aside">
          <p>
            I am a product-minded full-stack developer interested in the
            distance between a difficult problem and software people can
            actually use.
          </p>
          <Link href={`/${locale}/projects`}>
            See the work <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </header>
      <section className="section about-story">
        <div>
          <span className="eyebrow">01 / The long view</span>
          <h2>
            More than a decade of exploring different layers of technology.
          </h2>
        </div>
        <div className="prose">
          <p>
            I have been exploring and building with software for more than a
            decade across different areas of technology. That is not a claim of
            eleven years in formal employment. It is a description of a long
            path through web development, software products, Linux systems,
            automation, infrastructure, AI-assisted applications, SaaS, and
            product development.
          </p>
          <p>
            Moving between those areas changed the questions I ask. A user
            interface suggests a data model. A workflow suggests an automation
            boundary. A model integration suggests a trust and cost boundary. A
            deployment decision changes what the product can responsibly
            promise.
          </p>
        </div>
      </section>
      <section className="section belief-grid" aria-labelledby="beliefs-title">
        <div className="section-heading">
          <span className="eyebrow">02 / Working principles</span>
          <div>
            <h2 id="beliefs-title">The product is the whole system.</h2>
            <p>
              These principles keep the work direct when the implementation
              becomes complicated.
            </p>
          </div>
        </div>
        <div className="beliefs">
          <article>
            <span>01</span>
            <h3>Start with the operating problem.</h3>
            <p>
              The exciting technology matters after the user, constraint, owner,
              and useful outcome are clear.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Keep architecture legible.</h3>
            <p>
              A maintainable boundary is more valuable than an impressive
              abstraction no one can safely change.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Make failure part of the design.</h3>
            <p>
              Availability, recovery, moderation, privacy, and fallback behavior
              are product decisions.
            </p>
          </article>
          <article>
            <span>04</span>
            <h3>Use AI where it earns its place.</h3>
            <p>
              Intelligence should improve a real decision or workflow—not become
              decorative product language.
            </p>
          </article>
        </div>
      </section>
      <section className="section path-section">
        <div>
          <span className="eyebrow">03 / Product building</span>
          <h2>Developer and entrepreneur are connected roles.</h2>
        </div>
        <div className="prose">
          <p>
            Mentora is the flagship product I am developing: an AI-supported
            platform for schools, students, teachers, and administrators.
            StackON is the software company I founded and operate around product
            development and selected client work.
          </p>
          <p>
            I also completed systems administration internship experience at
            Özgür Yazılım A.Ş. It belongs in this story because infrastructure
            knowledge changes how I think about application reliability,
            security, deployment, and the cost of a feature after launch.
          </p>
          <p>
            I work remotely across locations. The movement is part of how I live
            and collaborate, but it is not the brand; the work remains centered
            on useful systems and clear communication.
          </p>
          <div className="button-row">
            <Link className="button" href={`/${locale}/projects/mentora`}>
              Explore Mentora
            </Link>
            <Link className="button" href={`/${locale}/stackon`}>
              Understand StackON
            </Link>
            <Link className="button button--signal" href={`/${locale}/contact`}>
              Start a conversation
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
