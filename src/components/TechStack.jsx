import { Fragment } from "react";
import { Frameworks } from "./Frameworks";

const skillProjects = {
  CUDA: { id: "cudadl", title: "CUDADL" },
  SwiftUI: { id: "kompass", title: "Kompass" },
  "ASP.NET Core (.NET)": { id: "cloudprint", title: "CloudPrint" },
  Azure: { id: "cloudprint", title: "CloudPrint" },
};

const groups = [
  {
    name: "Languages",
    skills: ["C++", "C#", "Kotlin", "Java", "JavaScript", "TypeScript", "Python", "SQL", "Swift"],
  },
  {
    name: "Web & mobile",
    skills: ["React", "Next.js", "Angular", "Node.js", "Express.js", "ASP.NET Core (.NET)", "Tailwind CSS", "Jetpack Compose", "SwiftUI"],
  },
  {
    name: "Databases",
    skills: ["MongoDB", "MySQL", "PostgreSQL", "Redis", "Firebase"],
  },
  {
    name: "GPU & AI",
    skills: ["CUDA", "cuBLAS", "Gemini API"],
  },
  {
    name: "Tools & cloud",
    skills: ["Git", "GitHub Actions", "CMake", "Android Studio", "Xcode", "VS Code", "Docker", "Postman", "AWS", "Azure", "Cloudflare"],
  },
];

export function TechStack() {
  return (
    <article id="tech-stack" className="tech-stack-card rounded-2xl border border-white/10" aria-labelledby="tech-stack-title">
      <div className="tech-stack-heading">
        <h3 id="tech-stack-title" className="text-xl font-semibold">Tech stack</h3>
        <p className="mt-1 hidden text-xs text-neutral-300 [@media(any-pointer:coarse)]:block">
          Tap a logo to see its name.
        </p>
      </div>
      <Frameworks />

      <dl aria-label="Technology stack" className="tech-stack-details grid content-center gap-3">
        {groups.map(({ name, skills }) => (
          <div key={name} className="text-sm leading-relaxed">
            <dt className="font-semibold text-white">{name}</dt>
            <dd className="text-neutral-300">
              {skills.map((skill, index) => {
                const project = skillProjects[skill];

                return (
                  <Fragment key={skill}>
                    {index > 0 && ", "}
                    {project ? (
                      <a
                        href={`#project-${project.id}`}
                        aria-label={`${skill} in ${project.title}`}
                        className="rounded-sm font-medium text-aqua underline underline-offset-4 hover:text-white"
                      >
                        {skill}
                      </a>
                    ) : skill}
                  </Fragment>
                );
              })}
            </dd>
          </div>
        ))}
      </dl>
    </article>
  );
}
