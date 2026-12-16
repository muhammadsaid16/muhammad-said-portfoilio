import { ProjectCatalog } from "./project-catalog";
import { categoriesByProject } from "../lib/project-categories";
import { caseStudies } from "../lib/case-studies";
import { DemoVideo } from "./demo-video";
import { LocaleProvider } from "./locale-provider";
import {
  homePath,
  projectPath,
  localize,
  type Locale,
} from "../lib/localization";
import Image from "next/image";
import Link from "next/link";
import { FoldArtwork, Icon, Mark } from "./brand";
import {
  CertificateGallery,
  Experiments,
  MobileMenu,
  Tagline,
} from "./interactions";
import { certificates, faqs, projects } from "../lib/content";
import { SkillsPanel } from "./skills-panel";
import { EditorialMotion } from "./editorial-motion";
import { Magnetic, TextEffect } from "./ui/motion-primitives";

const github = "https://github.com/muhammadsaid16";
const linkedin = "https://www.linkedin.com/in/mohamed-saeed-abkj3/";
function SocialLinks({ locale = "en" }: { locale?: Locale }) {
  const t = localize(locale);
  return (
    <div className="social-links">
      <a href={github} target="_blank" rel="noreferrer">
        {t("GitHub")}
        <Icon name="code" />
      </a>
      <a href={linkedin} target="_blank" rel="noreferrer">
        {t("LinkedIn")}{" "}
        <span className="linkedin-icon" aria-hidden="true">
          {t("in")}
        </span>
      </a>
    </div>
  );
}

function Header({ locale = "en" }: { locale?: Locale }) {
  const t = localize(locale);
  return (
    <header className="site-header">
      <Link
        className="brand"
        href={homePath(locale)}
        aria-label={t("Muhammad Said home")}
      >
        <Mark />
        <span>
          {t("Muhammad Said")}
          <span className="brand-role caption-2">
            {t("Independent web developer")}
          </span>
        </span>
      </Link>
      <nav className="desktop-nav" aria-label={t("Main navigation")}>
        <a href="#work">{t("Work")}</a>
        <a href="#about">{t("About")}</a>
        <a href="#credentials">{t("Credentials")}</a>
      </nav>
      <a className="header-contact button-sm" href="#contact">
        {t("Let’s talk")}
        <Icon name="plus" />
      </a>
      <a
        className="language-switch caption-1"
        href={homePath(locale === "en" ? "ar" : "en")}
        hrefLang={locale === "en" ? "ar" : "en"}
        lang={locale === "en" ? "ar" : "en"}
      >
        {locale === "en" ? "العربية" : "English"}
      </a>
      <MobileMenu />
    </header>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <span className="eyebrow">
      <span className="label-line" />
      {children}
    </span>
  );
}

function Hero({ locale = "en" }: { locale?: Locale }) {
  const t = localize(locale);
  return (
    <>
      <section className="hero hero-editorial">
        <div className="editorial-copy">
          <SectionLabel>
            {t("DEVELOPER. THINKER. ALWAYS A LEARNER.")}
          </SectionLabel>
          <h1 className="heading-display">
            <TextEffect
              lines={[t("Good ideas."), t("Thoughtfully"), t("built.")]}
              accentLast
            />
            <span className="hero-asterisk" aria-hidden="true">
              {t("✳")}
            </span>
          </h1>
          <p className="body-3 hero-description">
            {t(
              "I’m Muhammad Said. I turn curiosity into useful digital experiences, from the first interaction to the logic behind it.",
            )}
          </p>
          <div className="hero-actions">
            <Magnetic>
              <a href="#work" className="button">
                {t("Explore my work")}
                <Icon name="plus" />
              </a>
            </Magnetic>
            <span className="caption-2">
              {t("A little code.")}
              <br />
              {t("A lot of intention.")}
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <FoldArtwork />
          <div className="art-footnote caption-2">
            <span>{t("THINK IT. BUILD IT. MAKE IT BETTER.")}</span>
            <span>{t("MS / IDENTITY")}</span>
          </div>
        </div>
      </section>
      <ProofStrip locale={locale} />
    </>
  );
}

function ProofStrip({ locale = "en" }: { locale?: Locale }) {
  const t = localize(locale);
  return (
    <div className="proof-strip">
      <span className="caption-2">
        {t("A foundation built on")}
        <br />
        <strong>{t("learning by doing.")}</strong>
      </span>
      <div className="proof-brand ibm-word">
        {t("IBM")}
        <span>{t("SkillsBuild")}</span>
      </div>
      <div className="proof-brand helsinki-word">
        <span className="helsinki-symbol" aria-hidden="true">
          {t("H")}
        </span>
        <span>
          {t("University")}
          <br />
          {t("of Helsinki")}
        </span>
      </div>
      <div className="proof-brand nasa-word">
        {t("NASA")}
        <span>{t("SPACE APPS CHALLENGE")}</span>
      </div>
      <a className="proof-link caption-1" href="#credentials">
        {t("View credentials")}
        <Icon name="plus" />
      </a>
    </div>
  );
}

function Work({ locale = "en" }: { locale?: Locale }) {
  const t = localize(locale);
  return (
    <section className="section work-section" id="work">
      <div className="section-heading">
        <div>
          <SectionLabel>{t("SELECTED WORK")}</SectionLabel>
          <h2 className="heading-2">{t("Ideas out in the world.")}</h2>
        </div>
        <a
          className="text-link"
          href={github + "?tab=repositories"}
          target="_blank"
          rel="noreferrer"
        >
          {t("More on GitHub")}
          <Icon name="code" />
        </a>
      </div>
      <ProjectCatalog
        items={projects.map((project) => ({
          id: project.id,
          stack: project.stack,
          categories: categoriesByProject[project.id] ?? [],
          card: (
            <article className="project-card" key={project.id}>
              <a
                href={project.demoUrl ?? project.liveUrl ?? project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className={`project-art project-${project.id}`}
                aria-label={
                  project.demoUrl
                    ? t("Explore {name} browser demo", { name: project.name })
                    : project.liveUrl
                      ? t("Visit {name} live website", { name: project.name })
                      : t("Explore {name} source code on GitHub", {
                          name: project.name,
                        })
                }
              >
                <Image
                  src={project.screenshot}
                  width={1280}
                  height={633}
                  alt={
                    project.imageAlt ??
                    `${project.name} — application screenshot`
                  }
                  sizes="(max-width: 760px) 90vw, (max-width: 1440px) 46vw, 624px"
                />
                <span className="project-open">
                  <Icon name="plus" />
                </span>
              </a>
              <div className="project-meta">
                <span className="caption-2">
                  {project.demoUrl
                    ? t("BROWSER DEMO AVAILABLE")
                    : project.liveUrl
                      ? t("IN ACTIVE DEVELOPMENT")
                      : project.status === "not-deployed"
                        ? t("NOT DEPLOYED")
                        : t("SOURCE AVAILABLE")}
                </span>
                <a
                  href={project.demoUrl ?? project.liveUrl ?? project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="project-live caption-1"
                  aria-label={
                    project.demoUrl
                      ? `${t("Try browser demo")} — ${project.name}`
                      : project.liveUrl
                        ? t("Open {name} live site", { name: project.name })
                        : t("View {name} source code", { name: project.name })
                  }
                >
                  {project.demoUrl
                    ? t("Try browser demo")
                    : project.liveUrl
                      ? t("View live site")
                      : t("View source")}{" "}
                  <Icon
                    name={project.liveUrl || project.demoUrl ? "globe" : "code"}
                  />
                </a>
              </div>
              {project.demoUrl && (
                <p className="caption-2 project-demo-note">
                  {t("Browser demo · Local sample data")}
                </p>
              )}
              <div className="project-title">
                <h3 className="heading-4">{project.name}</h3>
                {project.repoUrl && (project.liveUrl || project.demoUrl) && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="icon-button"
                    aria-label={t("View {name} source code", {
                      name: project.name,
                    })}
                  >
                    <Icon name="code" />
                  </a>
                )}
              </div>
              <p className="project-tagline title-3" dir="auto">
                {t(project.tagline)}
              </p>
              <p className="body-3">{t(project.description)}</p>
              <ul
                className="skill-tags project-stack"
                aria-label={t("{name} technologies", { name: project.name })}
              >
                {project.stack.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
              <div className="project-extra-actions">
                <Link
                  className="text-link project-story-link"
                  href={projectPath(locale, project.id)}
                >
                  {t(
                    caseStudies.some((story) => story.slug === project.id)
                      ? "Read project story"
                      : "Project overview",
                  )}{" "}
                  <Icon name="plus" />
                </Link>
                <a
                  className="text-link caption-1 project-share-link"
                  href={`/social/projects/${project.id}.png`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={t("Open {name} sharing image", {
                    name: project.name,
                  })}
                >
                  {t("Sharing image")} <Icon name="download" />
                </a>
              </div>
              {project.id === "clinicbook" && (
                <details className="project-demo">
                  <summary className="text-link">
                    {t("Watch demo")} <Icon name="plus" />
                  </summary>
                  <DemoVideo project="clinicbook" locale={locale} />
                </details>
              )}
            </article>
          ),
        }))}
      />
    </section>
  );
}

function About({ locale = "en" }: { locale?: Locale }) {
  const t = localize(locale);
  return (
    <section className="section about-section" id="about">
      <div className="about-heading">
        <SectionLabel>{t("A LITTLE ABOUT ME")}</SectionLabel>
        <h2 className="heading-2">
          {t("The person")}
          <br />
          {t("behind the pixels.")}
        </h2>
        <div className="about-monogram">
          <Mark />
          <span className="caption-2">
            {t("Muhammad Said")}
            <br />
            {t("Developer & curious human")}
          </span>
        </div>
      </div>
      <div className="about-copy">
        <p className="about-lead heading-5">
          {t(
            "I like making complicated things feel simple. And making simple things feel considered.",
          )}
        </p>
        <p className="body-3">
          {t(
            "I’m a frontend first full stack developer. I build polished products, developer tools, and web applications, from responsive interfaces to local data and the services behind them.",
          )}
        </p>
        <p className="body-3">
          {t(
            "Learning is part of my process. From IBM SkillsBuild and Claude Academy to Full Stack Open and NASA Space Apps, I keep finding new ways to turn what I know into something useful.",
          )}
        </p>
        <SkillsPanel />
        <SocialLinks locale={locale} />
      </div>
    </section>
  );
}

function Credentials({ locale = "en" }: { locale?: Locale }) {
  const t = localize(locale);
  const heading = (
    <div className="section-heading">
      <div>
        <SectionLabel>{t("CONTINUOUSLY LEARNING")}</SectionLabel>
        <h2 className="heading-2">{t("Curiosity, with credentials.")}</h2>
      </div>
      <p className="body-3">
        {t("{count} milestones. One ongoing journey.", {
          count: certificates.length,
        })}
        <br />
        {t("Explore the learning behind the work.")}
      </p>
    </div>
  );
  const footer = (
    <div className="credentials-note caption-2">
      <Icon name="check" />
      <span>
        {t(
          "Original certificates and badges included. IBM and Claude Academy credentials link directly to verification.",
        )}
      </span>
    </div>
  );
  return <CertificateGallery heading={heading} footer={footer} />;
}

function Contact({ locale = "en" }: { locale?: Locale }) {
  const t = localize(locale);
  return (
    <section className="contact-section section" id="contact">
      <div>
        <SectionLabel>{t("HAVE SOMETHING IN MIND?")}</SectionLabel>
        <h2 className="heading-1">
          {t("Good things start")}
          <br />
          {t("with a hello.")}
        </h2>
        <p className="body-3">
          {t("An idea, a collaboration, or a conversation.")}
          <br />
          {t("I’d love to hear what you’re thinking.")}
        </p>
        <Magnetic>
          <a className="button" href="mailto:newmosaeed@gmail.com">
            {t("Let’s talk")}
            <Icon name="mail" />
          </a>
        </Magnetic>
      </div>
      <div className="contact-details">
        <span className="eyebrow">{t("DROP ME A LINE")}</span>
        <a className="contact-email title-1" href="mailto:newmosaeed@gmail.com">
          {t("newmosaeed@gmail.com")}
        </a>
        <SocialLinks locale={locale} />
        <div className="contact-signoff">
          <Icon name="spark" />
          <p className="body-3">
            {t("Built with care.")}
            <br />
            {t("Always room to grow.")}
          </p>
        </div>
      </div>
    </section>
  );
}

function Services({ locale }: { locale: Locale }) {
  const t = localize(locale);
  const services = [
    {
      icon: "layers" as const,
      title: "Interfaces that feel considered.",
      description:
        "Responsive React and Next.js interfaces, accessible components, and clear interaction states.",
      proof: "See the messaging workspace",
      slug: "imessage",
    },
    {
      icon: "code" as const,
      title: "Applications beyond the screen.",
      description:
        "Full stack workflows connecting the interface to APIs, relational data, and real time updates.",
      proof: "Explore the system decisions",
      slug: "imessage",
    },
    {
      icon: "globe" as const,
      title: "Useful, even without a connection.",
      description:
        "Local data, offline workflows, and browser based tools that keep personal information on the device.",
      proof: "Explore local processing",
      slug: "quran-cognitive-os",
    },
  ];
  return (
    <section className="section services-section" id="services">
      <div className="section-heading">
        <div>
          <SectionLabel>{t("WHAT I CAN HELP WITH")}</SectionLabel>
          <h2 className="heading-2">
            {t("From a useful idea to a working product.")}
          </h2>
        </div>
        <a className="text-link" href="#contact">
          {t("Discuss your project")} <Icon name="plus" />
        </a>
      </div>
      <div className="services-grid">
        {services.map((service, index) => (
          <article className="service-card" key={service.title}>
            <div className="service-number">
              <span className="caption-2">0{index + 1}</span>
              <Icon name={service.icon} />
            </div>
            <h3 className="heading-5">{t(service.title)}</h3>
            <p className="body-3">{t(service.description)}</p>
            <Link
              className="text-link caption-1"
              href={projectPath(locale, service.slug)}
            >
              {t(service.proof)} <Icon name="plus" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  );
}

function Availability({ locale }: { locale: Locale }) {
  const t = localize(locale);
  return (
    <section id="opportunities" className="section availability-section">
      <div>
        <SectionLabel>{t("LET’S BUILD SOMETHING USEFUL")}</SectionLabel>
        <h2 className="heading-2">{t("Open to the next opportunity.")}</h2>
        <p className="body-3">
          {t(
            "Frontend and full stack work, from interface details to the services behind them.",
          )}
        </p>
      </div>
      <div className="availability-actions">
        <a
          className="button"
          href="mailto:newmosaeed@gmail.com?subject=Work%20opportunity"
        >
          {t("Discuss an opportunity")} <Icon name="mail" />
        </a>
      </div>
    </section>
  );
}

export default function Portfolio({ locale = "en" }: { locale?: Locale }) {
  const t = localize(locale);
  return (
    <LocaleProvider locale={locale}>
      <div className="portfolio">
        <a className="skip-link" href="#main">
          {t("Skip to content")}
        </a>
        <EditorialMotion />
        <div className="page-shell">
          <Header locale={locale} />
          <main id="main">
            <Hero locale={locale} />
            <Work locale={locale} />
            <div className="tagline-section">
              <SectionLabel>{t("A SIMPLE APPROACH")}</SectionLabel>
              <Tagline>
                {t(
                  "Stay curious. Build with intention. Make something that makes a difference.",
                )}
              </Tagline>
              <span className="tagline-signature caption-1">
                {t("THE WAY I LIKE TO WORK.")}
              </span>
            </div>
            <About locale={locale} />
            <Credentials locale={locale} />
            <section className="section experiments-section" id="experiments">
              <div className="section-heading">
                <div>
                  <SectionLabel>{t("THE PLAYGROUND")}</SectionLabel>
                  <h2 className="heading-2">
                    {t("A little room to experiment.")}
                  </h2>
                </div>
                <span className="caption-2">{t("GO ON. TRY SOMETHING.")}</span>
              </div>
              <Experiments />
            </section>
            <section className="section faq-section">
              <div>
                <SectionLabel>{t("BEFORE YOU ASK")}</SectionLabel>
                <h2 className="heading-3">{t("A few more things.")}</h2>
              </div>
              <div className="faq-list">
                {faqs.map(([q, a]) => (
                  <details key={t(q)}>
                    <summary className="title-3">
                      {t(q)}
                      <Icon name="plus" />
                    </summary>
                    <p className="body-3">{t(a)}</p>
                  </details>
                ))}
              </div>
            </section>
            <Services locale={locale} />
            <Availability locale={locale} />
            <Contact locale={locale} />
          </main>
          <footer className="site-footer">
            <a className="brand footer-brand" href="#main">
              <Mark />
              <span>{t("Muhammad Said")}</span>
            </a>
            <span className="caption-2">
              {t("© 2026 Muhammad Said. Made with intention.")}
            </span>
            <a className="caption-1" href="#main">
              {t("Back to top")}
              <Icon name="plus" />
            </a>
          </footer>
        </div>
      </div>
    </LocaleProvider>
  );
}
