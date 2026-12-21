import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useRef } from "react";

// React Bits-inspired TiltedCard: cursor-reactive 3D tilt with spotlight & glare.
export default function TiltedCard({
  children,
  className = "",
  rotateAmplitude = 8,
  scaleOnHover = 1.02,
  spotlightColor = "rgba(34, 211, 238, 0.16)",
  ...props
}) {
  const cardRef = useRef(null);
  const reduceMotion = useReducedMotion();

  const rotateX = useSpring(useMotionValue(0), { stiffness: 240, damping: 24, mass: 0.6 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 240, damping: 24, mass: 0.6 });
  const scale = useSpring(1, { stiffness: 260, damping: 24 });

  const handlePointerMove = (event) => {
    if (reduceMotion || event.pointerType === "touch") return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const offsetX = event.clientX - rect.left;
    const offsetY = event.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const nextRotateY = ((offsetX - centerX) / centerX) * rotateAmplitude;
    const nextRotateX = -((offsetY - centerY) / centerY) * rotateAmplitude;

    rotateX.set(nextRotateX);
    rotateY.set(nextRotateY);
    node.style.setProperty("--spotlight-x", `${offsetX}px`);
    node.style.setProperty("--spotlight-y", `${offsetY}px`);
    node.style.setProperty("--spotlight-opacity", "1");
  };

  const handlePointerEnter = (event) => {
    if (reduceMotion || event.pointerType === "touch") return;
    scale.set(scaleOnHover);
  };

  const handlePointerLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    scale.set(1);
    cardRef.current?.style.setProperty("--spotlight-opacity", "0");
  };

  return (
    <motion.div
      ref={cardRef}
      className={`rb-tilted-card rb-spotlight-card ${className}`.trim()}
      style={{
        "--spotlight-x": "50%",
        "--spotlight-y": "50%",
        "--spotlight-opacity": 0,
        "--spotlight-color": spotlightColor,
        rotateX: reduceMotion ? 0 : rotateX,
        rotateY: reduceMotion ? 0 : rotateY,
        scale: reduceMotion ? 1 : scale,
        transformPerspective: 1000
      }}
      onPointerMove={handlePointerMove}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      {children}
    </motion.div>
  );
}
