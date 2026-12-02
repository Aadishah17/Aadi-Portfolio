import { useEffect, useRef, useState } from "react";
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
  const pinned = label?.pinned === true;

  useEffect(() => {
    if (!pinned) return;

    function dismissOnPointerDown(event) {
      const target = event.target;
      if (
        target instanceof Element &&
        illustrationRef.current?.contains(target) &&
        target.closest(".tech-orbit-badge")
      ) return;

      setLabel(null);
    }

    document.addEventListener("pointerdown", dismissOnPointerDown);
    return () => document.removeEventListener("pointerdown", dismissOnPointerDown);
  }, [pinned]);

  function showLabel(event, name, pin = false) {
    const area = illustrationRef.current.getBoundingClientRect();
    const badge = event.currentTarget.getBoundingClientRect();
    const visibleLeft = Math.max(badge.left, area.left);
    const visibleRight = Math.min(badge.right, area.right);
    const above = badge.top - area.top >= 40;

    const nextLabel = {
      name,
      above,
      pinned: pin,
      x: (visibleLeft + visibleRight) / 2 - area.left,
      y: (above ? badge.top - 6 : badge.bottom + 6) - area.top,
    };

    setLabel((current) => {
      if (!current?.pinned) return nextLabel;
      if (!pin) return current;
      return current.name === name ? null : nextLabel;
    });
  }

  function hoverLogo(event, name) {
    if (event.pointerType !== "touch") showLabel(event, name);
  }

  function leaveLogo() {
    setLabel((current) => current?.pinned ? current : null);
  }

  const logoInteractions = {
    selectedName: pinned ? label.name : undefined,
    onLogoEnter: hoverLogo,
    onLogoLeave: leaveLogo,
    onLogoTap: (event, name) => showLabel(event, name, true),
  };

  return (
    <div ref={illustrationRef} className="tech-stack-illustration" data-label-pinned={pinned} aria-hidden="true">
      <div className="tech-orbit">
        <OrbitingCircles logos={outerLogos} iconSize={58} radius={170} duration={54} {...logoInteractions} />
        <OrbitingCircles logos={innerLogos} iconSize={50} radius={104} duration={42} reverse {...logoInteractions} />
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
