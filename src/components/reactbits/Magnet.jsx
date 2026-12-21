import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useRef } from "react";

// React Bits-inspired Magnet: pulls interactive elements gently toward the cursor.
export default function Magnet({
  children,
  className = "",
  padding = 40,
  magnetStrength = 3.2,
  disabled = false
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const isDisabled = disabled || reduceMotion;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.45 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.45 });

  const handlePointerMove = (event) => {
    if (isDisabled || event.pointerType === "touch") return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const distX = event.clientX - centerX;
    const distY = event.clientY - centerY;

    if (
      Math.abs(distX) < rect.width / 2 + padding &&
      Math.abs(distY) < rect.height / 2 + padding
    ) {
      rawX.set(distX / magnetStrength);
      rawY.set(distY / magnetStrength);
    }
  };

  const handlePointerLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  if (isDisabled) {
    return <span className={`rb-magnet ${className}`.trim()}>{children}</span>;
  }

  return (
    <motion.span
      ref={ref}
      className={`rb-magnet ${className}`.trim()}
      style={{ x, y, display: "inline-flex" }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      {children}
    </motion.span>
  );
}
