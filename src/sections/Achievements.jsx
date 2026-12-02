import { useState } from "react";
import { useReducedMotion } from "motion/react";
import Marquee from "../components/Marquee";

const highlights = [
  {
    value: "253×",
    title: "GPU memory pool benchmark",
    detail: "Reported speedup for a 64 MiB buffer versus cudaMalloc/cudaFree.",
  },
  {
    value: "97%",
    title: "Of cuBLAS throughput",
    detail: "Custom Tensor Core GEMM with FP16/BF16 mixed precision.",
  },
  {
    value: "4.9×",
    title: "Faster than the naive kernel",
    detail: "Measured on the CUDADL Tensor Core GEMM implementation.",
  },
  {
    value: "30%",
    title: "Lower API response latency",
    detail: "After adding targeted MongoDB indexes in CollabLearn.",
  },
  {
    value: "15%",
    title: "Stability improvement",
    detail: "After resolving 10+ legacy defects at ZM Lifestyle.",
  },
  {
    value: "1780",
    title: "Peak LeetCode rating",
    detail: "470+ problems solved across arrays, trees, graphs, and DP.",
  },
  {
    value: "1.6×",
    title: "Kernel speedup",
    detail: "Fused Bias+ReLU/GELU kernels in the mixed-precision tensor framework.",
  },
];

const firstRow = highlights.slice(0, 4);
const secondRow = highlights.slice(4);

function HighlightCard({ value, title, detail, animated = false }) {
  return (
    <article className={`rounded-xl border border-white/10 bg-linear-to-br from-indigo to-storm p-5 ${animated ? "w-64 shrink-0 sm:w-72" : ""}`}>
      <p className="text-3xl font-bold text-white">{value}</p>
      <h3 className="mt-2 text-sm font-semibold text-neutral-100">{title}</h3>
      <p className="mt-2 text-xs leading-relaxed text-neutral-400">{detail}</p>
    </article>
  );
}

export default function Achievements() {
  const [showAll, setShowAll] = useState(false);
  const reduceMotion = useReducedMotion();
  const showStatic = showAll || reduceMotion;

  return (
    <section className="c-space section-spacing" id="achievements">
      <h2 className="text-heading">Achievements</h2>
      <article id="parul-feature" className="mt-8 grid gap-7 rounded-2xl border border-aqua/25 bg-linear-to-br from-indigo to-midnight p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_12rem] md:items-center">
        <div>
          <p className="text-sm font-semibold text-aqua">
            Parul University feature · <time dateTime="2026-11-04">November 4, 2026</time>
          </p>
          <h3 className="mt-3 text-2xl font-semibold text-white sm:text-3xl">
            How I built Kompass while studying for the Swift exam
          </h3>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-neutral-300">
            Kompass is an iOS navigation app that calculates routes and arrival times on the phone, even without a connection.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
            <a
              className="text-aqua underline underline-offset-4 hover:text-white"
              href="https://www.paruluniversity.ac.in/blog/aadi-shah-apple-swift-certification-parul-university/"
              target="_blank"
              rel="noreferrer"
            >
              Read the university feature <span aria-hidden="true">↗</span>
            </a>
            <a className="text-white underline underline-offset-4 hover:text-aqua" href="#project-kompass">
              See Kompass <span aria-hidden="true">↑</span>
            </a>
          </div>
        </div>
        <div className="border-t border-white/10 pt-5 md:border-t-0 md:border-l md:pt-0 md:pl-6">
          <p className="text-3xl font-bold tracking-tight text-white sm:text-4xl">925/1000</p>
          <p className="mt-1 text-sm font-medium text-neutral-300">App Development with Swift Associate</p>
          <p className="mt-1 text-xs text-neutral-400">Certiport · October 2026</p>
        </div>
      </article>
      <div className="mt-8 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-semibold">Benchmarks and milestones</h3>
        {!reduceMotion && (
          <button
            type="button"
            aria-controls="portfolio-metrics"
            onClick={() => setShowAll((current) => !current)}
            className="cursor-pointer rounded-lg border border-white/15 px-3 py-2 text-sm text-neutral-200 hover:bg-white/10"
          >
            {showAll ? "Animate stats" : "Show all stats"}
          </button>
        )}
      </div>
      <div id="portfolio-metrics" className="mt-3">
        {showStatic ? (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item) => <HighlightCard key={item.title} {...item} />)}
          </div>
        ) : (
          <div className="relative overflow-hidden">
            <Marquee pauseOnHover className="w-full [--duration:40s]">
              {firstRow.map((item) => <HighlightCard key={item.title} {...item} animated />)}
            </Marquee>
            <Marquee reverse pauseOnHover className="w-full [--duration:46s]">
              {secondRow.map((item) => <HighlightCard key={item.title} {...item} animated />)}
            </Marquee>
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/12 bg-linear-to-r from-primary" />
            <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-1/12 bg-linear-to-l from-primary" />
          </div>
        )}
      </div>
      <p className="mt-5 text-sm leading-relaxed text-neutral-400">
        Also certified in IBM AI Fundamentals (September 2025) and AWS Academy Cloud Foundations (September 2025).
      </p>
    </section>
  );
}
