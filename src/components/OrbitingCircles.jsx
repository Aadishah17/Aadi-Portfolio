const orbitDiameter = 400;

export function OrbitingCircles({
  logos,
  radius,
  iconSize,
  duration,
  reverse = false,
  selectedName,
  onLogoEnter,
  onLogoLeave,
  onLogoTap,
}) {
  return (
    <>
      <svg viewBox="0 0 400 400" className="pointer-events-none absolute inset-0 size-full" fill="none">
        <circle cx={orbitDiameter / 2} cy={orbitDiameter / 2} r={radius} className="stroke-white/25" />
      </svg>
      {logos.map(([asset, name], index) => (
        <div
          key={asset}
          className="tech-orbit-badge"
          data-selected={selectedName === name || undefined}
          onPointerEnter={(event) => onLogoEnter(event, name)}
          onPointerLeave={onLogoLeave}
          onPointerUp={(event) => {
            if (event.isPrimary && (event.pointerType === "touch" || event.pointerType === "pen")) {
              onLogoTap(event, name);
            }
          }}
          style={{
            "--orbit-radius": `calc(var(--orbit-diameter) * ${radius / orbitDiameter})`,
            "--orbit-badge-size": `calc(var(--orbit-diameter) * ${iconSize / orbitDiameter})`,
            "--orbit-angle": `${(index * 360) / logos.length}deg`,
            "--orbit-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal",
          }}
        >
          <img
            src={`${import.meta.env.BASE_URL}assets/logos/${asset}.svg`}
            alt=""
            loading="lazy"
            decoding="async"
            className="pointer-events-none size-[76%] rounded-[12%] object-contain"
          />
        </div>
      ))}
    </>
  );
}
