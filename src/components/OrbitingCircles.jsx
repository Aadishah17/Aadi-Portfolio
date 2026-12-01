import { Children } from "react";

const orbitDiameter = 400;

export function OrbitingCircles({ children, radius, iconSize, duration, reverse = false }) {
  const items = Children.toArray(children);

  return (
    <>
      <svg viewBox="0 0 400 400" className="absolute inset-0 size-full" fill="none">
        <circle cx={orbitDiameter / 2} cy={orbitDiameter / 2} r={radius} className="stroke-white/25" />
      </svg>
      {items.map((child, index) => (
        <div
          key={child.key}
          className="tech-orbit-badge"
          style={{
            "--orbit-radius": `calc(var(--orbit-diameter) * ${radius / orbitDiameter})`,
            "--orbit-badge-size": `calc(var(--orbit-diameter) * ${iconSize / orbitDiameter})`,
            "--orbit-angle": `${(index * 360) / items.length}deg`,
            "--orbit-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal",
          }}
        >
          {child}
        </div>
      ))}
    </>
  );
}
