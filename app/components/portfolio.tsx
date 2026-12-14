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
function SocialLinks() {
  return (
    <div className="social-links">
      <a href={github} target="_blank" rel="noreferrer">
        GitHub <Icon name="code" />
      </a>
      <a href={linkedin} target="_blank" rel="noreferrer">
        LinkedIn{" "}
        <span className="linkedin-icon" aria-hidden="true">
          in
        </span>
      </a>
    </div>
  );
}

function Header() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="Muhammad Said home">
        <Mark />
        <span>
          Muhammad Said
          <span className="brand-role caption-2">
            Independent web developer
          </span>
        </span>
      </Link>
      <nav className="desktop-nav" aria-label="Main navigation">
        <a href="#work">Work</a>
        <a href="#about">About</a>
        <a href="#credentials">Credentials</a>
      </nav>
      <a className="header-contact button-sm" href="#contact">
        Let’s talk <Icon name="plus" />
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

function Hero() {
  return (
    <>
      <section className="hero hero-editorial">
        <div className="editorial-copy">
          <SectionLabel>DEVELOPER. THINKER. ALWAYS A LEARNER.</SectionLabel>
          <h1 className="heading-display">
            <TextEffect
              lines={["Good ideas.", "Thoughtfully", "built."]}
              accentLast
            />
            <span className="hero-asterisk" aria-hidden="true">
              ✳
            </span>
          </h1>
          <p className="body-3 hero-description">
            I’m Muhammad Said. I turn curiosity into useful digital experiences,
            from the first interaction to the logic behind it.
          </p>
          <div className="hero-actions">
            <Magnetic>
              <a href="#work" className="button">
                Explore my work <Icon name="plus" />
              </a>
            </Magnetic>
            <span className="caption-2">
              A little code.
              <br />A lot of intention.
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <FoldArtwork />
          <div className="art-footnote caption-2">
            <span>THINK IT. BUILD IT. MAKE IT BETTER.</span>
            <span>MS / IDENTITY</span>
          </div>
        </div>
      </section>
      <ProofStrip />
    </>
  );
}

function ProofStrip() {
  return (
    <div className="proof-strip">
      <span className="caption-2">
        A foundation built on
        <br />
        <strong>learning by doing.</strong>
      </span>
      <div className="proof-brand ibm-word">
        IBM <span>SkillsBuild</span>
      </div>
      <div className="proof-brand helsinki-word">
        <span className="helsinki-symbol" aria-hidden="true">
          H
        </span>
        <span>
          University
          <br />
          of Helsinki
        </span>
      </div>
      <div className="proof-brand nasa-word">
        NASA<span>SPACE APPS CHALLENGE</span>
      </div>
      <a className="proof-link caption-1" href="#credentials">
        View credentials <Icon name="plus" />
      </a>
    </div>
  );
}

function Work() {
  return (
    <section className="section work-section" id="work">
      <div className="section-heading">
        <div>
          <SectionLabel>SELECTED WORK</SectionLabel>
          <h2 className="heading-2">Ideas out in the world.</h2>
        </div>
        <a
          className="text-link"
          href={github + "?tab=repositories"}
          target="_blank"
          rel="noreferrer"
        >
          More on GitHub <Icon name="code" />
        </a>
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.id}>
            <a
              href={project.liveUrl ?? project.repoUrl}
              target="_blank"
              rel="noreferrer"
              className={`project-art project-${project.id}`}
              aria-label={
                project.liveUrl
                  ? `Visit ${project.name} live website`
                  : `Explore ${project.name} source code on GitHub`
              }
            >
              <Image
                src={project.screenshot}
                width={1280}
                height={633}
                alt={
                  project.imageAlt ?? `${project.name} — application screenshot`
                }
                sizes="(max-width: 760px) 90vw, (max-width: 1440px) 46vw, 624px"
              />
              <span className="project-open">
                <Icon name="plus" />
              </span>
            </a>
            <div className="project-meta">
              <span className="caption-2">
                {project.liveUrl ? "IN ACTIVE DEVELOPMENT" : "NOT DEPLOYED"}
              </span>
              <a
                href={project.liveUrl ?? project.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="project-live caption-1"
                aria-label={
                  project.liveUrl
                    ? `Open ${project.name} live site`
                    : `View ${project.name} source code`
                }
              >
                {project.liveUrl ? "View live site" : "View source"}{" "}
                <Icon name={project.liveUrl ? "globe" : "code"} />
              </a>
            </div>
            <div className="project-title">
              <h3 className="heading-4">{project.name}</h3>
              {project.repoUrl && project.liveUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="icon-button"
                  aria-label={`View ${project.name} source code`}
                >
                  <Icon name="code" />
                </a>
              )}
            </div>
            <p className="project-tagline title-3" dir="auto">
              {project.tagline}
            </p>
            <p className="body-3">{project.description}</p>
            <ul
              className="skill-tags project-stack"
              aria-label={`${project.name} technologies`}
            >
              {project.stack.map((tool) => (
                <li key={tool}>{tool}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="more-project">
        <div>
          <span className="eyebrow">ALSO BUILT</span>
          <h3 className="heading-5">Sanad</h3>
          <p className="body-3">
            A local tool for documenting internet issues and following up on
            provider complaints.
          </p>
        </div>
        <div className="additional-project-links">
          <a
            href="https://sanad-eight-dun.vercel.app"
            target="_blank"
            rel="noreferrer"
            className="text-link"
            aria-label="Visit Sanad live website"
          >
            View live site <Icon name="globe" />
          </a>
          <a
            href="https://github.com/muhammadsaid16/Sanad"
            target="_blank"
            rel="noreferrer"
            className="icon-button"
            aria-label="View Sanad source code"
          >
            <Icon name="code" />
          </a>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="about-heading">
        <SectionLabel>A LITTLE ABOUT ME</SectionLabel>
        <h2 className="heading-2">
          The person
          <br />
          behind the pixels.
        </h2>
        <div className="about-monogram">
          <Mark />
          <span className="caption-2">
            Muhammad Said
            <br />
            Developer & curious human
          </span>
        </div>
      </div>
      <div className="about-copy">
        <p className="about-lead heading-5">
          I like making complicated things feel simple. And making simple things
          feel considered.
        </p>
        <p className="body-3">
          I’m a frontend first full stack developer. I build polished products,
          developer tools, and web applications, from responsive interfaces to
          local data and the services behind them.
        </p>
        <p className="body-3">
          Learning is part of my process. From IBM SkillsBuild and Claude Academy
          to Full Stack Open and NASA Space Apps, I keep finding new ways to turn
          what I know into something useful.
        </p>
        <SkillsPanel />
        <SocialLinks />
      </div>
    </section>
  );
}

function Credentials() {
  const heading = (
    <div className="section-heading">
      <div>
        <SectionLabel>CONTINUOUSLY LEARNING</SectionLabel>
        <h2 className="heading-2">Curiosity, with credentials.</h2>
      </div>
      <p className="body-3">
        {certificates.length} milestones. One ongoing journey.
        <br />
        Explore the learning behind the work.
      </p>
    </div>
  );
  const footer = (
    <div className="credentials-note caption-2">
      <Icon name="check" />
      <span>
        Original certificates and badges included. IBM and Claude Academy
        credentials link directly to verification.
      </span>
    </div>
  );
  return <CertificateGallery heading={heading} footer={footer} />;
}

function Contact() {
  return (
    <section className="contact-section section" id="contact">
      <div>
        <SectionLabel>HAVE SOMETHING IN MIND?</SectionLabel>
        <h2 className="heading-1">
          Good things start
          <br />
          with a hello.
        </h2>
        <p className="body-3">
          An idea, a collaboration, or a conversation.
          <br />
          I’d love to hear what you’re thinking.
        </p>
        <Magnetic>
          <a className="button" href="mailto:newmosaeed@gmail.com">
            Let’s talk <Icon name="mail" />
          </a>
        </Magnetic>
      </div>
      <div className="contact-details">
        <span className="eyebrow">DROP ME A LINE</span>
        <a className="contact-email title-1" href="mailto:newmosaeed@gmail.com">
          newmosaeed@gmail.com
        </a>
        <SocialLinks />
        <div className="contact-signoff">
          <Icon name="spark" />
          <p className="body-3">
            Built with care.
            <br />
            Always room to grow.
          </p>
        </div>
      </div>
    </section>
  );
}

export default function Portfolio() {
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <EditorialMotion />
      <div className="page-shell">
        <Header />
        <main id="main">
          <Hero />
          <Work />
          <div className="tagline-section">
            <SectionLabel>A SIMPLE APPROACH</SectionLabel>
            <Tagline>
              Stay curious. Build with intention. Make something that makes a
              difference.
            </Tagline>
            <span className="tagline-signature caption-1">
              THE WAY I LIKE TO WORK.
            </span>
          </div>
          <About />
          <Credentials />
          <section className="section experiments-section" id="experiments">
            <div className="section-heading">
              <div>
                <SectionLabel>THE PLAYGROUND</SectionLabel>
                <h2 className="heading-2">A little room to experiment.</h2>
              </div>
              <span className="caption-2">GO ON. TRY SOMETHING.</span>
            </div>
            <Experiments />
          </section>
          <section className="section faq-section">
            <div>
              <SectionLabel>BEFORE YOU ASK</SectionLabel>
              <h2 className="heading-3">A few more things.</h2>
            </div>
            <div className="faq-list">
              {faqs.map(([q, a]) => (
                <details key={q}>
                  <summary className="title-3">
                    {q}
                    <Icon name="plus" />
                  </summary>
                  <p className="body-3">{a}</p>
                </details>
              ))}
            </div>
          </section>
          <Contact />
        </main>
        <footer className="site-footer">
          <a className="brand footer-brand" href="#main">
            <Mark />
            <span>Muhammad Said</span>
          </a>
          <span className="caption-2">
            © 2026 Muhammad Said. Made with intention.
          </span>
          <a className="caption-1" href="#main">
            Back to top <Icon name="plus" />
          </a>
        </footer>
      </div>
    </div>
  );
}
