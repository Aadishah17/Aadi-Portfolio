import { useRef, useState } from "react";
import { OrbitingCircles } from "./OrbitingCircles";

const outerLogos = [
  ["cplusplus", "C++"],
  ["csharp", "C#"],
  ["javascript", "JavaScript"],
  ["react", "React"],
  ["angular", "Angular"],
  ["python", "Python"],
  ["kotlin", "Kotlin"],
  ["swift", "Swift"],
  ["java", "Java"],
  ["amazonwebservices", "AWS"],
];

const innerLogos = [
  ["dotnet", ".NET"],
  ["azure", "Microsoft Azure"],
  ["github", "GitHub"],
  ["git", "Git"],
  ["docker", "Docker"],
  ["postgresql", "PostgreSQL"],
  ["xcode", "Xcode"],
  ["tailwindcss", "Tailwind CSS"],
  ["visualstudiocode", "Visual Studio Code"],
  ["cloudflare", "Cloudflare"],
];

export function Frameworks() {
  const illustrationRef = useRef(null);
  const [label, setLabel] = useState(null);

  function showLabel(event, name) {
    if (event.pointerType === "touch") return;

    const area = illustrationRef.current.getBoundingClientRect();
    const badge = event.currentTarget.getBoundingClientRect();
    const visibleLeft = Math.max(badge.left, area.left);
    const visibleRight = Math.min(badge.right, area.right);
    const above = badge.top - area.top >= 40;

    setLabel({
      name,
      above,
      x: (visibleLeft + visibleRight) / 2 - area.left,
      y: (above ? badge.top - 6 : badge.bottom + 6) - area.top,
    });
  }

  function hideLabel() {
    setLabel(null);
  }

  return (
    <div ref={illustrationRef} className="tech-stack-illustration" aria-hidden="true">
      <div className="tech-orbit">
        <OrbitingCircles logos={outerLogos} iconSize={58} radius={170} duration={54} onLogoEnter={showLabel} onLogoLeave={hideLabel} />
        <OrbitingCircles logos={innerLogos} iconSize={50} radius={104} duration={42} reverse onLogoEnter={showLabel} onLogoLeave={hideLabel} />
      </div>
      {label && (
        <div
          className="tech-orbit-label"
          data-above={label.above}
          style={{ "--label-x": `${label.x}px`, "--label-y": `${label.y}px` }}
        >
          <span className="rounded-md border border-white/20 bg-midnight px-2.5 py-1 text-xs font-semibold text-white shadow-lg">
            {label.name}
          </span>
        </div>
      )}
    </div>
  );
}
