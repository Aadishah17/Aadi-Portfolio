import { useRef, useState } from "react";

const links = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Achievements", "#achievements"],
  ["Contact", "#contact"],
];

function Navigation({ onNavigate }) {
  return (
    <ul className="flex flex-col gap-1 md:flex-row md:items-center md:gap-5 lg:gap-7">
      {links.map(([label, href]) => (
        <li key={href}>
          <a
            className="block rounded-md px-3 py-2 text-sm text-neutral-300 transition-colors hover:bg-white/5 hover:text-white md:px-0 md:hover:bg-transparent"
            href={href}
            onClick={onNavigate}
          >
            {label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const toggleRef = useRef(null);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-primary/90 backdrop-blur-lg"
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          setIsOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <div className="mx-auto flex min-h-14 max-w-7xl items-center justify-between gap-4 c-space">
        <a href="#home" onClick={() => setIsOpen(false)} className="text-lg font-bold text-white">
          Aadi Shah
        </a>
        <button
          ref={toggleRef}
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          className="cursor-pointer rounded-md border border-white/10 p-2 hover:bg-white/10 md:hidden"
        >
          <img src={`${import.meta.env.BASE_URL}assets/${isOpen ? "close" : "menu"}.svg`} className="size-5" alt="" />
        </button>
        <nav aria-label="Main navigation" className="hidden md:block">
          <Navigation />
        </nav>
      </div>
      <nav
        id="mobile-navigation"
        aria-label="Main navigation"
        hidden={!isOpen}
        className="max-h-[calc(100dvh-3.5rem)] overflow-y-auto px-4 pb-3 md:hidden"
      >
        <Navigation onNavigate={() => setIsOpen(false)} />
      </nav>
    </header>
  );
}
