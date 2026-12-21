import { useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ReactLenis, useLenis } from "lenis/react";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const LENIS_OPTIONS = {
  lerp: 0.085,
  duration: 1.15,
  smoothWheel: true,
  autoRaf: false,
  anchors: { offset: -76, duration: 1.15 }
};

function ScrollTriggerBridge() {
  useLenis(() => {
    ScrollTrigger.update();
  }, []);

  return null;
}

export default function SmoothScroll({ children }) {
  const lenisRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;

    const update = (time) => {
      lenisRef.current?.lenis?.raf(time * 1000);
    };

    gsap.ticker.add(update);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(update);
    };
  }, [reduceMotion]);

  if (reduceMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis ref={lenisRef} root autoRaf={false} options={LENIS_OPTIONS}>
      <ScrollTriggerBridge />
      {children}
    </ReactLenis>
  );
}
