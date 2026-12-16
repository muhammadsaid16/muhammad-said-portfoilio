import { ArchitectureDiagram } from "./architecture-diagram";
import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { projects } from "../lib/content";
import { caseStudies, inLanguage } from "../lib/case-studies";
import {
  homePath,
  projectPath,
  localize,
  type Locale,
} from "../lib/localization";
import { Mark, Icon } from "./brand";
import { DemoVideo } from "./demo-video";

export function storyMetadata(slug: string, locale: Locale): Metadata {
  const story = caseStudies.find((item) => item.slug === slug);
  const project = projects.find((item) => item.id === slug);
  if (!project) return {};
  const title = `${project.name} — ${locale === "ar" ? "تفاصيل المشروع | محمد سعيد" : "Project story | Muhammad Said"}`;
  const description = story
    ? inLanguage(story.intro, locale)
    : localize(locale)(project.description);
  const path = projectPath(locale, slug);
  return {
    title,
    description,
    alternates: {
      canonical: path,
      languages: {
        en: projectPath("en", slug),
        ar: projectPath("ar", slug),
        "x-default": projectPath("en", slug),
      },
    },
    openGraph: {
      title,
      description,
      url: path,
      locale: locale === "ar" ? "ar_EG" : "en_US",
      images: [
        {
          url: `/social/projects/${slug}.png`,
          width: 1200,
          height: 630,
          alt: `${project.name} — project by Muhammad Said`,
        },
      ],
    },
    twitter: {
      title,
      description,
      card: "summary_large_image",
      images: [
        {
          url: `/social/projects/${slug}.png`,
          width: 1200,
          height: 630,
          alt: `${project.name} — project by Muhammad Said`,
        },
      ],
    },
  };
}

export function ProjectStory({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const story = caseStudies.find((item) => item.slug === slug);
  const project = projects.find((item) => item.id === slug);
  if (!project) notFound();
  const t = localize(locale);
  const read = (value: Parameters<typeof inLanguage>[0]) =>
    inLanguage(value, locale);
  return (
    <div className="portfolio story-page">
      <div className="page-shell">
        <a className="skip-link" href="#main">
          {t("Skip to content")}
        </a>
        <header className="story-header">
          <Link className="brand" href={homePath(locale)}>
            <Mark />
            <span>{t("Muhammad Said")}</span>
          </Link>
          <a
            className="language-switch caption-1"
            href={projectPath(locale === "en" ? "ar" : "en", slug)}
            lang={locale === "en" ? "ar" : "en"}
            hrefLang={locale === "en" ? "ar" : "en"}
          >
            {locale === "en" ? "العربية" : "English"}
          </a>
        </header>
        <main id="main">
          <Link className="text-link" href={`${homePath(locale)}#work`}>
            {t("Back to projects")} <Icon name="plus" />
          </Link>
          <section className="story-hero">
            <span className="eyebrow">
              {t(story ? "PROJECT STORIES" : "PROJECT OVERVIEW")} /{" "}
              {project.index}
            </span>
            <h1 className="heading-1" dir="auto">
              {project.name}
            </h1>
            <p className="story-intro heading-4">
              {story ? read(story.intro) : t(project.tagline)}
            </p>
            <div className="story-actions">
              {project.demoUrl && (
                <a
                  className="button"
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("Try browser demo")} <Icon name="globe" />
                </a>
              )}
              {project.liveUrl && (
                <a
                  className="button"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("View live site")} <Icon name="globe" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  className="text-link"
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("Explore the code")} <Icon name="code" />
                </a>
              )}
              <span className="caption-2">
                {t(
                  project.demoUrl
                    ? "Browser demo · Local sample data"
                    : !project.liveUrl
                      ? "Source available · Local demo"
                      : slug === "naqla"
                        ? "Live beta"
                        : "Live application",
                )}
              </span>
            </div>
            <ul
              className="skill-tags"
              aria-label={t("{name} technologies", { name: project.name })}
            >
              {project.stack.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </section>
          <figure className="story-image">
            <Image
              src={project.screenshot}
              width={1280}
              height={633}
              sizes="(max-width: 1440px) 90vw, 1280px"
              alt={project.imageAlt ?? `${project.name} application screenshot`}
              loading="eager"
            />
          </figure>
          {story && (
            <div className="story-flow" aria-label={t("Technical decisions")}>
              {story.flow.map((step, i) => (
                <div key={step.en}>
                  <span className="caption-2" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <span className="title-3">{read(step)}</span>
                </div>
              ))}
            </div>
          )}
          <ArchitectureDiagram slug={slug} locale={locale} />
          {story ? (
            <>
              <section className="story-section">
                <h2 className="heading-3">{t("The problem")}</h2>
                <p className="body-3">{read(story.problem)}</p>
              </section>
              <section className="story-section">
                <h2 className="heading-3">{t("My contribution")}</h2>
                <p className="body-3">{read(story.contribution)}</p>
              </section>
              <section className="story-decisions">
                <span className="eyebrow">{t("Technical decisions")}</span>
                <div>
                  {story.decisions.map((decision, i) => (
                    <article key={decision.title.en}>
                      <span className="caption-2">0{i + 1}</span>
                      <h2 className="heading-5">{read(decision.title)}</h2>
                      <p className="body-3">{read(decision.body)}</p>
                    </article>
                  ))}
                </div>
              </section>
              <section className="story-section">
                <h2 className="heading-3">{t("Challenges and tradeoffs")}</h2>
                <p className="body-3">{read(story.tradeoff)}</p>
              </section>
              <section className="story-section">
                <h2 className="heading-3">{t("What it delivers")}</h2>
                <p className="body-3">{read(story.outcome)}</p>
              </section>
            </>
          ) : (
            <section className="story-section">
              <h2 className="heading-3">{t("Project overview")}</h2>
              <p className="body-3">{t(project.description)}</p>
            </section>
          )}
          {(slug === "imessage" || slug === "clinicbook") && (
            <section className="story-demo">
              <h2 className="heading-3">{t("Project walkthrough")}</h2>
              <DemoVideo project={slug} locale={locale} />
            </section>
          )}
          {story && (
            <section className="story-sources">
              <h2 className="heading-5">{t("Sources and further reading")}</h2>
              {story.sources.map((source) => (
                <a
                  key={source.url}
                  className="text-link"
                  href={source.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  {source.label} <Icon name="code" />
                </a>
              ))}
            </section>
          )}
          <nav className="story-next" aria-label={t("More project stories")}>
            <span className="eyebrow">{t("More project stories")}</span>
            {caseStudies
              .filter((item) => item.slug !== slug)
              .map((item) => (
                <Link
                  key={item.slug}
                  className="text-link"
                  href={projectPath(locale, item.slug)}
                >
                  {projects.find((p) => p.id === item.slug)?.name}{" "}
                  <Icon name="plus" />
                </Link>
              ))}
          </nav>
        </main>
        <footer className="site-footer">
          <Link href={homePath(locale)}>{t("Muhammad Said")}</Link>
          <a className="text-link" href={`${homePath(locale)}#contact`}>
            {t("Let’s talk")} <Icon name="mail" />
          </a>
        </footer>
      </div>
    </div>
  );
}
