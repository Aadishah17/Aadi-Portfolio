import { lazy, Suspense } from "react";
import { useReducedMotion } from "motion/react";
import HeroText from "../components/HeroText";
import ParallaxBackground from "../components/parallaxBackground";

const HeroScene = lazy(() => import("../components/HeroScene"));

const Hero = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section id="home" tabIndex={-1} className="relative isolate min-h-svh overflow-hidden pb-12">
      <ParallaxBackground reduceMotion={reduceMotion} />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-b from-primary/80 via-primary/35 to-transparent md:bg-linear-to-r md:from-primary/90 md:to-transparent" />
      {!reduceMotion && (
        <figure aria-hidden="true" className="absolute inset-0 mx-auto max-w-[105rem]">
          <Suspense fallback={null}>
            <HeroScene />
          </Suspense>
        </figure>
      )}
      <div className="mx-auto flex max-w-7xl justify-center c-space md:justify-start">
        <HeroText reduceMotion={reduceMotion} />
      </div>
    </section>
  );
};

export default Hero;
