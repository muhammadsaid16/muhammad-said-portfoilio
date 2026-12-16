"use client";

import { useLocale } from "./locale-provider";

import { usePrefersReducedMotion as useReducedMotion } from "./ui/use-motion-preference";

import { useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import groups from "../lib/stack.json";
import { Icon } from "./brand";

export function SkillsPanel() {
  const { locale, t } = useLocale();
  const id = useId();
  const [active, setActive] = useState(0);
  const [tool, setTool] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const reduced = useReducedMotion();
  const group = groups[active];
  const selected = group.tools[Math.min(tool, group.tools.length - 1)];
  function select(index: number) {
    setActive(index);
    setTool(0);
  }
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next = index;
    if (event.key === "ArrowRight")
      next =
        (index + (locale === "ar" ? -1 : 1) + groups.length) % groups.length;
    else if (event.key === "ArrowLeft")
      next =
        (index + (locale === "ar" ? 1 : -1) + groups.length) % groups.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = groups.length - 1;
    else return;
    event.preventDefault();
    select(next);
    buttons.current[next]?.focus();
  }
  return (
    <div className="compact-skills">
      <div className="skills-panel-heading">
        <span className="eyebrow">{t("MY TOOLKIT")}</span>
        <span className="caption-2">{t("The right tool for the idea.")}</span>
      </div>
      <div
        className="skills-tabs"
        role="tablist"
        aria-label={t("Skill categories")}
      >
        {groups.map((item, index) => (
          <button
            key={item.id}
            id={`${id}-tab-${index}`}
            role="tab"
            aria-selected={active === index}
            aria-controls={`${id}-panel`}
            tabIndex={active === index ? 0 : -1}
            ref={(node) => {
              buttons.current[index] = node;
            }}
            onClick={() => select(index)}
            onKeyDown={(event) => navigate(event, index)}
          >
            {active === index && (
              <motion.span
                className="skills-tab-highlight"
                layoutId={`${id}-highlight`}
                transition={
                  reduced
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 350, damping: 35 }
                }
              />
            )}
            <span>{t(item.id === "tools" ? "Tools" : item.label)}</span>
            <span className="skills-tab-count">{item.tools.length}</span>
          </button>
        ))}
      </div>
      <div
        id={`${id}-panel`}
        className="skills-tab-panel"
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        tabIndex={0}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={group.id}
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : -6 }}
            transition={{
              duration: reduced ? 0 : 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <div
              className="compact-skill-chips"
              role="group"
              aria-label={t("{name} technologies", { name: t(group.label) })}
            >
              {group.tools.map((item, index) => (
                <button
                  key={item.name}
                  aria-pressed={tool === index}
                  onClick={() => setTool(index)}
                >
                  {item.name}
                  <span
                    className={
                      tool === index ? "skill-check selected" : "skill-check"
                    }
                  >
                    <Icon name="check" />
                  </span>
                </button>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
        <p className="skills-tool-detail caption-2" aria-live="polite">
          <strong>{selected.name}</strong>
          <span>{t(selected.role)}</span>
        </p>
      </div>
    </div>
  );
}
