import { useEffect, useId, useRef } from "react";

export default function ProjectDetails({ project, onDismiss }) {
  const titleId = useId();
  const dialogRef = useRef(null);
  const { title, description, subDescription, image, layout, github, live, benchmark, implementation } = project;

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
      dialog.close();
    };
  }, []);

  function dismiss() {
    dialogRef.current.close();
    onDismiss();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        dismiss();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-3xl overscroll-contain rounded-2xl border border-white/15 bg-midnight p-0 text-white shadow-2xl backdrop:bg-black/75 backdrop:backdrop-blur-sm"
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-2xl font-bold sm:text-3xl">{title}</h2>
          <button
            type="button"
            onClick={dismiss}
            aria-label={`Close ${title} details`}
            className="shrink-0 cursor-pointer rounded-lg border border-white/15 bg-white/5 p-2 hover:bg-white/15"
          >
            <img src={`${import.meta.env.BASE_URL}assets/close.svg`} className="size-5" alt="" />
          </button>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-neutral-300">{description}</p>
        <div className={`mt-5 grid gap-5 ${layout === "portrait" ? "sm:grid-cols-[10rem_1fr] sm:items-center" : ""}`}>
          <img
            src={image}
            alt={`${title} project preview`}
            className={`w-full rounded-xl border border-white/10 bg-indigo object-contain ${layout === "portrait" ? "max-h-60" : "max-h-72"}`}
          />
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-neutral-300">
            {subDescription.map((point) => <li key={point}>{point}</li>)}
          </ul>
        </div>
        {benchmark && (
          <section className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5">
            <h3 className="text-lg font-semibold">{benchmark.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-neutral-300">{benchmark.setup}</p>
            <dl className="mt-4 grid gap-3 sm:grid-cols-2">
              {benchmark.timings.map(({ label, average }) => (
                <div key={label} className="rounded-lg bg-midnight px-3 py-2.5">
                  <dt className="font-mono text-xs text-neutral-300">{label}</dt>
                  <dd className="mt-1 text-sm text-neutral-300">
                    <strong className="text-white">{average}</strong> per iteration
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-neutral-400">{benchmark.method}</p>
            <a href={benchmark.source} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold text-aqua underline underline-offset-4">
              See the benchmark results <span aria-hidden="true">↗</span>
            </a>
          </section>
        )}
        {implementation && (
          <section className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4 sm:p-5">
            <h3 className="text-lg font-semibold">{implementation.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-neutral-300">{implementation.intro}</p>
            <ol className="mt-4 grid gap-3 sm:grid-cols-3">
              {implementation.steps.map(({ title, detail }) => (
                <li key={title} className="min-w-0 rounded-lg bg-midnight px-3 py-2.5">
                  <h4 className="text-sm font-semibold text-white">{title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-neutral-300">{detail}</p>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-xs leading-relaxed text-neutral-400">{implementation.note}</p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
              {implementation.sources.map(({ label, href }) => (
                <a key={href} href={href} target="_blank" rel="noreferrer" className="text-sm font-semibold text-aqua underline underline-offset-4">
                  {label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </section>
        )}
        <div className="mt-6 flex flex-wrap gap-5 border-t border-white/10 pt-4 text-sm font-semibold">
          {github && <a href={github} target="_blank" rel="noreferrer" className="text-aqua hover:underline">View on GitHub <span aria-hidden="true">↗</span></a>}
          {live && <a href={live} target="_blank" rel="noreferrer" className="text-aqua hover:underline">Open live demo <span aria-hidden="true">↗</span></a>}
        </div>
      </div>
    </dialog>
  );
}
