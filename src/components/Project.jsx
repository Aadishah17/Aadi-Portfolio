import { useState } from "react";
import ProjectDetails from "./ProjectDetails";

export default function Project({ project, featured }) {
  const [showDetails, setShowDetails] = useState(false);
  const { id, title, description, github, live, featureHref, image, layout, tags } = project;
  const isPortrait = layout === "portrait";

  return (
    <article
      id={`project-${id}`}
      className={`group flex min-w-0 flex-col overflow-hidden rounded-2xl border border-white/10 bg-midnight transition-colors hover:border-white/25 ${featured ? "xl:col-span-3" : "xl:col-span-2"}`}
    >
      <div className={`relative isolate overflow-hidden bg-indigo ${featured ? "h-52 sm:h-60" : "h-44 sm:h-48"}`}>
        {isPortrait && (
          <img
            src={image}
            alt=""
            loading="lazy"
            className="absolute inset-0 -z-10 size-full scale-110 object-cover opacity-25 blur-xl"
          />
        )}
        <img
          src={image}
          alt=""
          loading="lazy"
          decoding="async"
          className={`size-full motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.03] ${isPortrait ? "object-contain p-3" : "object-cover object-top"}`}
        />
      </div>
      <div className="flex flex-1 flex-col border-t border-white/10 p-5 sm:p-6">
        <h3 className="text-2xl font-semibold">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-neutral-300">{description}</p>
        <ul aria-label="Technologies" className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <li key={tag.id} className="rounded-md border border-white/10 bg-white/5 px-2 py-1 text-xs text-neutral-300">
              {tag.name}
            </li>
          ))}
        </ul>
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-5 text-sm font-semibold">
          <button
            type="button"
            aria-haspopup="dialog"
            aria-label={`Project details for ${title}`}
            onClick={() => setShowDetails(true)}
            className="cursor-pointer text-aqua hover:underline"
          >
            Project details <span aria-hidden="true">→</span>
          </button>
          {github && (
            <a href={github} target="_blank" rel="noreferrer" aria-label={`${title} on GitHub`} className="text-neutral-300 hover:text-white hover:underline">
              GitHub <span aria-hidden="true">↗</span>
            </a>
          )}
          {live && (
            <a href={live} target="_blank" rel="noreferrer" aria-label={`Live demo for ${title}`} className="text-neutral-300 hover:text-white hover:underline">
              Live demo <span aria-hidden="true">↗</span>
            </a>
          )}
          {featureHref && (
            <a href={featureHref} className="text-neutral-300 hover:text-white hover:underline">
              University feature <span aria-hidden="true">↓</span>
            </a>
          )}
        </div>
      </div>
      {showDetails && (
        <ProjectDetails project={project} onDismiss={() => setShowDetails(false)} />
      )}
    </article>
  );
}
