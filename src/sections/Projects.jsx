import Project from "../components/Project";
import { myProjects } from "../constants";

export default function Projects() {
  return (
    <section id="projects" className="c-space section-spacing">
      <h2 className="text-heading">Selected projects</h2>
      <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
        {myProjects.map((project, index) => (
          <Project key={project.id} project={project} featured={index < 2} />
        ))}
      </div>
    </section>
  );
}
