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
  return (
    <article id="tech-stack" className="tech-stack-card rounded-2xl border border-white/10" aria-labelledby="tech-stack-title">
      <h3 id="tech-stack-title" className="tech-stack-heading text-xl font-semibold">Tech stack</h3>
      <Frameworks />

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
