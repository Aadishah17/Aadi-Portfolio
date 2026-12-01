import { FlipWords } from "./FlipWords";

const words = ["CUDA", "Android", "SwiftUI", ".NET"];

export default function HeroText({ reduceMotion }) {
  return (
    <div className="relative z-10 mt-28 max-w-xl text-center sm:mt-36 md:mt-44 md:text-left">
      <p className="text-sm font-medium text-aqua sm:text-base">
        Computer Science & Engineering student at Parul University
      </p>
      <h1 className="mt-3 text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
        Aadi Shah
      </h1>
      <p className="mx-auto mt-5 max-w-md text-lg leading-relaxed text-neutral-200 md:mx-0 md:text-xl">
        I build GPU kernels in CUDA, backend services in .NET, and mobile apps that can work offline.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3 md:justify-start">
        <a
          href="#projects"
          className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-midnight transition-colors hover:bg-neutral-200"
        >
          View projects <span className="ml-2" aria-hidden="true">↓</span>
        </a>
        <a
          href={`${import.meta.env.BASE_URL}Aadi_Shah_Resume.pdf`}
          download="Aadi_Shah_Resume.pdf"
          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-primary/60 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy"
        >
          Download résumé <span aria-hidden="true">↓</span>
        </a>
      </div>
      {!reduceMotion && (
        <div className="mt-7 h-7 overflow-hidden text-sm text-neutral-300" aria-hidden="true">
          Building with <FlipWords words={words} className="font-semibold text-white" />
        </div>
      )}
    </div>
  );
}
