import { useState } from "react";
import { Frameworks } from "./Frameworks";

const groups = [
  {
    name: "Languages",
    skills: "C++, C#, Kotlin, Java, JavaScript, TypeScript, Python, SQL, Swift",
  },
  {
    name: "Web & mobile",
    skills: "React, Next.js, Angular, Node.js, Express.js, ASP.NET Core, Tailwind CSS, Jetpack Compose, SwiftUI",
  },
  {
    name: "Databases",
    skills: "MongoDB, MySQL, PostgreSQL, Redis, Firebase",
  },
  {
    name: "GPU & AI",
    skills: "CUDA, cuBLAS, Gemini API",
  },
  {
    name: "Tools & cloud",
    skills: "Git, GitHub Actions, CMake, Android Studio, Xcode, VS Code, Docker, Postman, AWS, Azure, Cloudflare",
  },
];

export function TechStack() {
  const [paused, setPaused] = useState(false);

  return (
    <article id="tech-stack" className="tech-stack-card rounded-2xl border border-white/10" aria-labelledby="tech-stack-title">
      <div className="tech-stack-heading flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h3 id="tech-stack-title" className="text-xl font-semibold">Tech stack</h3>
        <button
          type="button"
          className="cursor-pointer rounded-full border border-white/15 px-3 py-1.5 text-xs font-medium text-neutral-200 transition-colors hover:bg-white/10 hover:text-white motion-reduce:hidden"
          onClick={() => setPaused((current) => !current)}
        >
          {paused ? "Resume orbit" : "Pause orbit"}
        </button>
      </div>

      <div className="tech-stack-illustration" data-paused={paused} aria-hidden="true">
        <Frameworks />
      </div>

      <dl aria-label="Technology stack" className="tech-stack-details grid content-center gap-3">
        {groups.map(({ name, skills }) => (
          <div key={name} className="text-sm leading-relaxed">
            <dt className="font-semibold text-white">{name}</dt>
            <dd className="text-neutral-300">{skills}</dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
