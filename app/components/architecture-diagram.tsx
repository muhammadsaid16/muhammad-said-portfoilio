import { architectures } from "../lib/architecture";
import { localize, type Locale } from "../lib/localization";
const positions: Record<string, [number, number]> = {
  client: [450, 83],
  local: [150, 83],
  core: [450, 250],
  data: [750, 250],
  worker: [450, 417],
};
export function ArchitectureDiagram({
  slug,
  locale,
}: {
  slug: string;
  locale: Locale;
}) {
  const id = `architecture-${slug}`;
  const architecture = architectures[slug];
  if (!architecture) return null;
  const t = localize(locale);
  return (
    <section className="story-architecture" aria-labelledby={`${id}-title`}>
      <span className="eyebrow">{t("BEHIND THE INTERFACE")}</span>
      <h2 className="heading-3" id={`${id}-title`}>
        {t("How the pieces connect.")}
      </h2>
      <figure className="architecture-figure">
        <div className="architecture-map" dir="ltr">
          <svg
            viewBox="0 0 900 500"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="architecture-lines"
          >
            <defs>
              <marker
                id={`${id}-arrow`}
                markerWidth="8"
                markerHeight="8"
                refX="7"
                refY="4"
                orient="auto-start-reverse"
              >
                <path
                  d="M1 1 7 4 1 7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />
              </marker>
            </defs>
            {architecture.edges.map((edge, index) => {
              const a =
                positions[
                  architecture.nodes.find((node) => node.id === edge.from)!
                    .position
                ];
              const b =
                positions[
                  architecture.nodes.find((node) => node.id === edge.to)!
                    .position
                ];
              const dx = b[0] - a[0],
                dy = b[1] - a[1],
                distance = Math.hypot(dx, dy);
              const start = Math.abs(dx) > Math.abs(dy) ? 128 : 60;
              const end = Math.abs(dx) > Math.abs(dy) ? 128 : 60;
              const x1 = a[0] + (dx / distance) * start;
              const y1 = a[1] + (dy / distance) * start;
              const x2 = b[0] - (dx / distance) * end;
              const y2 = b[1] - (dy / distance) * end;
              const path =
                Math.abs(dy) > 250 && dx === 0
                  ? `M${x1} ${y1} C680 ${y1},680 ${y2},${x2} ${y2}`
                  : `M${x1} ${y1} L${x2} ${y2}`;
              return (
                <path
                  key={index}
                  d={path}
                  fill="none"
                  markerStart={
                    edge.bidirectional ? `url(#${id}-arrow)` : undefined
                  }
                  markerEnd={`url(#${id}-arrow)`}
                />
              );
            })}
          </svg>
          <ol className="architecture-nodes">
            {architecture.nodes.map((node) => (
              <li
                key={node.id}
                className={`architecture-node architecture-${node.position}`}
                dir={locale === "ar" ? "rtl" : "ltr"}
              >
                <span className="title-3">{node.title[locale]}</span>
                <span className="caption-2">{node.detail[locale]}</span>
              </li>
            ))}
          </ol>
        </div>
        <figcaption className="body-3">
          {architecture.caption[locale]}
        </figcaption>
      </figure>
    </section>
  );
}
