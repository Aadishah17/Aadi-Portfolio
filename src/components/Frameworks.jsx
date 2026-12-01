import { OrbitingCircles } from "./OrbitingCircles";

const outerLogos = [
  "cplusplus",
  "csharp",
  "javascript",
  "react",
  "angular",
  "python",
  "kotlin",
  "swift",
  "java",
  "amazonwebservices",
];

const innerLogos = [
  "dotnet",
  "azure",
  "github",
  "git",
  "docker",
  "postgresql",
  "xcode",
  "tailwindcss",
  "visualstudiocode",
  "cloudflare",
];

function Logo({ name }) {
  return (
    <img
      src={`${import.meta.env.BASE_URL}assets/logos/${name}.svg`}
      alt=""
      loading="lazy"
      decoding="async"
      className="size-[76%] rounded-[12%] object-contain"
    />
  );
}

export function Frameworks() {
  return (
    <div className="tech-orbit">
      <OrbitingCircles iconSize={70} radius={170} duration={54}>
        {outerLogos.map((name) => <Logo key={name} name={name} />)}
      </OrbitingCircles>
      <OrbitingCircles iconSize={58} radius={104} duration={42} reverse>
        {innerLogos.map((name) => <Logo key={name} name={name} />)}
      </OrbitingCircles>
    </div>
  );
}
