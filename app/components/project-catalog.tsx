"use client";
import { useId, useState, type ReactNode } from "react";
import {
  projectCategories,
  type ProjectCategory,
} from "../lib/project-categories";
import { useLocale } from "./locale-provider";

type Item = {
  id: string;
  stack: string[];
  categories: ProjectCategory[];
  card: ReactNode;
};
export function ProjectCatalog({ items }: { items: Item[] }) {
  const { t } = useLocale();
  const id = useId();
  const [category, setCategory] = useState<ProjectCategory>("all");
  const [technology, setTechnology] = useState("all");
  const technologies = [...new Set(items.flatMap((item) => item.stack))].sort();
  const matches = (item: Item) =>
    (category === "all" || item.categories.includes(category)) &&
    (technology === "all" || item.stack.includes(technology));
  const count = items.filter(matches).length;
  const reset = () => {
    setCategory("all");
    setTechnology("all");
  };
  return (
    <>
      <div className="project-filters">
        <div
          className="filter-group project-category-filters"
          role="group"
          aria-label={t("Filter projects by type")}
        >
          {projectCategories.map((item) => (
            <button
              type="button"
              key={item.id}
              className={`filter button-sm ${category === item.id ? "active" : ""}`}
              aria-pressed={category === item.id}
              onClick={() => setCategory(item.id)}
            >
              {t(item.label)}
            </button>
          ))}
        </div>
        <div className="project-technology-filter">
          <label className="caption-1" htmlFor={id}>
            {t("Technology")}
          </label>
          <select
            id={id}
            value={technology}
            onChange={(event) => setTechnology(event.target.value)}
          >
            <option value="all">{t("All technologies")}</option>
            {technologies.map((tool) => (
              <option value={tool} key={tool}>
                {tool}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="project-filter-status">
        <p className="caption-2" role="status">
          {t("{count} of {total} projects", { count, total: items.length })}
        </p>
        {(category !== "all" || technology !== "all") && (
          <button type="button" className="text-link caption-1" onClick={reset}>
            {t("Reset filters")}
          </button>
        )}
      </div>
      <div className="projects-grid">
        {items.map((item) => (
          <div className="project-slot" key={item.id} hidden={!matches(item)}>
            {item.card}
          </div>
        ))}
      </div>
      {count === 0 && (
        <div className="project-empty">
          <h3 className="heading-5">
            {t("No projects match this combination.")}
          </h3>
          <p className="body-3">
            {t(
              "Try another technology or clear the filters to explore all projects.",
            )}
          </p>
          <button type="button" className="button" onClick={reset}>
            {t("Show all projects")}
          </button>
        </div>
      )}
    </>
  );
}
