"use client";

import { useLocale } from "./locale-provider";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { CertificateRail } from "./certificate-rail";
import { certificates, type Certificate } from "../lib/content";
import { Icon } from "./brand";

export function MobileMenu() {
  const { t } = useLocale();
  const [open, setOpen] = useState(false);
  return (
    <div className="mobile-menu">
      <button
        type="button"
        className="icon-button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        aria-label={t(open ? "Close navigation" : "Open navigation")}
      >
        <Icon name={open ? "close" : "menu"} />
      </button>
      {open && (
        <nav id="mobile-navigation" aria-label={t("Mobile navigation")}>
          {["Work", "About", "Credentials", "Contact"].map((item) => (
            <a
              key={t(item)}
              href={`#${item.toLowerCase()}`}
              onClick={() => setOpen(false)}
            >
              {t(item)}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}

export function Tagline({ children }: { children: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
      return;
    const words = node.querySelectorAll("span");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("word-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 1 },
    );
    words.forEach((word) => observer.observe(word));
    return () => observer.disconnect();
  }, []);
  return (
    <p className="tagline heading-2" ref={ref}>
      {children.split(" ").map((word, i) => (
        <span key={i} style={{ transitionDelay: `${i * 28}ms` }}>
          {word}{" "}
        </span>
      ))}
    </p>
  );
}

export function CertificateGallery({
  heading,
  footer,
}: {
  heading: ReactNode;
  footer: ReactNode;
}) {
  const { locale, t } = useLocale();
  const [filter, setFilter] = useState("All");
  const [selected, setSelected] = useState<Certificate | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const shown = certificates.filter(
    (c) => filter === "All" || c.category === filter,
  );
  useEffect(() => {
    if (selected) dialog.current?.showModal();
  }, [selected]);
  function close() {
    dialog.current?.close();
  }
  const toolbar = (
    <div className="gallery-toolbar">
      <div
        className="filter-group"
        role="group"
        aria-label={t("Filter credentials")}
      >
        {["All", "IBM", "Other"].map((label) => (
          <button
            className={`filter button-sm ${filter === label ? "active" : ""}`}
            key={label}
            aria-pressed={filter === label}
            onClick={() => setFilter(label)}
          >
            {t(
              label === "All"
                ? "All credentials"
                : label === "IBM"
                  ? "IBM SkillsBuild"
                  : "Beyond IBM",
            )}
            {label === "All" && <span>{certificates.length}</span>}
          </button>
        ))}
      </div>
      <span className="caption-2 gallery-count" aria-live="polite">
        {t("{count} credentials", { count: shown.length })}
      </span>
    </div>
  );
  const cards = (
    <>
      {shown.map((c) => (
        <button
          className="certificate-card"
          key={c.id}
          onClick={(event) => {
            lastTrigger.current = event.currentTarget;
            setSelected(c);
          }}
          aria-label={t("Preview {title} certificate", { title: c.title })}
        >
          <div className={`certificate-image certificate-${c.id}`}>
            <Image
              src={c.image}
              alt=""
              width={700}
              height={500}
              sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 28vw"
            />
            <span className="preview-label button-sm">
              <Icon name="plus" />
              {t("View certificate")}
            </span>
          </div>
          <div
            className="certificate-info"
            dir={locale === "ar" ? "rtl" : "ltr"}
          >
            <span className="caption-2">{c.issuer}</span>
            <h3 className="title-2">{c.title}</h3>
            <span className="caption-2 certificate-date">
              {new Date(c.date + "T12:00:00Z").toLocaleDateString(locale, {
                month: "short",
                year: "numeric",
                timeZone: "UTC",
              })}
              <Icon name="plus" />
            </span>
          </div>
        </button>
      ))}
    </>
  );
  return (
    <>
      <CertificateRail
        heading={heading}
        toolbar={toolbar}
        footer={footer}
        count={shown.length}
        filterKey={filter}
      >
        {cards}
      </CertificateRail>
      <dialog
        className="certificate-dialog"
        ref={dialog}
        onClose={() => {
          setSelected(null);
          if (
            document.activeElement === document.body ||
            dialog.current?.contains(document.activeElement)
          ) {
            lastTrigger.current?.focus({ preventScroll: true });
          }
        }}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
        aria-labelledby="certificate-title"
      >
        {selected && (
          <>
            <div className="dialog-header">
              <div>
                <span className="eyebrow">{selected.issuer}</span>
                <h2 className="heading-5" id="certificate-title">
                  {selected.title}
                </h2>
              </div>
              <button
                className="icon-button"
                onClick={close}
                aria-label={t("Close certificate preview")}
              >
                <Icon name="close" />
              </button>
            </div>
            <div className="dialog-image">
              <Image
                src={selected.image}
                alt={`${selected.title} certificate issued by ${selected.issuer}`}
                width={1400}
                height={1000}
                sizes="90vw"
              />
            </div>
            <div className="dialog-actions">
              <a
                href={selected.original}
                target="_blank"
                rel="noreferrer"
                className="button button-secondary"
              >
                {t("Open original")}
                <Icon name="download" />
              </a>
              {selected.verify && (
                <a
                  href={selected.verify}
                  target="_blank"
                  rel="noreferrer"
                  className="button"
                >
                  {t("Verify credential")}
                  <Icon name="check" />
                </a>
              )}
            </div>
          </>
        )}
      </dialog>
    </>
  );
}

export function Experiments() {
  const { t } = useLocale();
  const [demo, setDemo] = useState<"responsive" | "api">("responsive");
  const [size, setSize] = useState("Desktop");
  const [theme, setTheme] = useState(false);
  const [response, setResponse] = useState(false);
  return (
    <div className="experiment-layout">
      <div className="experiment-description">
        <div
          className="experiment-tabs"
          role="group"
          aria-label={t("Choose interactive demo")}
        >
          <button
            className={demo === "responsive" ? "active" : ""}
            aria-pressed={demo === "responsive"}
            onClick={() => setDemo("responsive")}
          >
            <Icon name="layers" />
            {t("Interface lab")}
          </button>
          <button
            className={demo === "api" ? "active" : ""}
            aria-pressed={demo === "api"}
            onClick={() => setDemo("api")}
          >
            <Icon name="code" />
            {t("Response explorer")}
          </button>
        </div>
        <span className="eyebrow">{t("INTERACTIVE PORTFOLIO DEMO")}</span>
        <h3 className="heading-4">
          {t(
            demo === "responsive"
              ? "Good design fits. Everywhere."
              : "A little logic behind the interface.",
          )}
        </h3>
        <p className="body-3">
          {t(
            demo === "responsive"
              ? "A small experiment in responsive layouts. Change the viewport and theme to see an interface adapt in real time."
              : "Explore the shape of a JSON response. This local demo shows how structured data can become a clear, readable interface.",
          )}
        </p>
        <div className="skill-tags">
          <span>{t("JavaScript")}</span>
          <span>{demo === "responsive" ? "Responsive CSS" : "JSON"}</span>
          <span>{t("React")}</span>
        </div>
      </div>
      <div className={`demo-panel ${theme ? "demo-dark" : ""}`}>
        <div className="demo-toolbar">
          <span className="caption-3">
            {demo === "responsive" ? "responsive.preview" : "response.preview"}
          </span>
          {demo === "responsive" ? (
            <button
              className="button-sm theme-toggle"
              onClick={() => setTheme(!theme)}
              aria-pressed={theme}
            >
              {t(theme ? "Use light theme" : "Use dark theme")}
            </button>
          ) : (
            <span className="caption-3">{t("LOCAL DEMO")}</span>
          )}
        </div>
        {demo === "responsive" ? (
          <>
            <div
              className="viewport-controls"
              role="group"
              aria-label={t("Demo viewport size")}
            >
              {["Mobile", "Tablet", "Desktop"].map((s) => (
                <button
                  className={s === size ? "active" : ""}
                  onClick={() => setSize(s)}
                  key={s}
                  aria-pressed={s === size}
                >
                  {t(s)}
                </button>
              ))}
            </div>
            <div className={`mini-site mini-${size.toLowerCase()}`}>
              <div className="mini-nav">
                <span className="mini-logo">{t("m.")}</span>
                <span>{t("Made to adapt.")}</span>
                <Icon name="menu" />
              </div>
              <div className="mini-hero">
                <span className="caption-3">
                  {t("SMALL DETAILS. BIG DIFFERENCE.")}
                </span>
                <strong>
                  {t("A space for")}
                  <br />
                  {t("good ideas.")}
                </strong>
                <div className="mini-pill">
                  {t("Thoughtfully built")}
                  <Icon name="spark" />
                </div>
              </div>
              <div className="mini-cards">
                <div />
                <div />
                <div />
              </div>
            </div>
            <p className="demo-caption caption-2" aria-live="polite">
              {t(size)} {t("layout")} · {t(theme ? "Dark" : "Light")}{" "}
              {t("theme")}
            </p>
          </>
        ) : (
          <div className="api-demo">
            <div className="api-endpoint">
              <span>{t("GET")}</span>
              <code>{t("/demo/developer")}</code>
            </div>
            <button className="button" onClick={() => setResponse(!response)}>
              {t(response ? "Clear response" : "Send demo request")}
              <Icon name="code" />
            </button>
            <pre aria-live="polite">
              {response
                ? JSON.stringify(
                    {
                      status: 200,
                      name: "Muhammad Said",
                      credentials: certificates.length,
                      curiosity: true,
                    },
                    null,
                    2,
                  )
                : t("Send a request to explore the response.")}
            </pre>
            <span className="caption-2">
              {t("Sample data · Runs locally in your browser")}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
