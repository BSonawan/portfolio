import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform
} from "framer-motion";
import { useRef, useState } from "react";

function DockItem({ item, mouseX, baseSize, magnification, distance }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);
  const reduceMotion = useReducedMotion();

  const distanceFromMouse = useTransform(mouseX, (val) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect || !Number.isFinite(val)) return distance * 2;
    return val - (rect.left + rect.width / 2);
  });

  const targetSize = useTransform(
    distanceFromMouse,
    [-distance, 0, distance],
    [baseSize, magnification, baseSize]
  );

  const size = useSpring(targetSize, { mass: 0.12, stiffness: 190, damping: 14 });
  const Icon = item.icon;

  return (
    <motion.a
      ref={ref}
      className="rb-dock-item"
      href={item.href}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noreferrer" : undefined}
      aria-label={item.ariaLabel || item.label}
      style={{
        width: reduceMotion ? baseSize : size,
        height: reduceMotion ? baseSize : size
      }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setHovered(true)}
      onBlur={() => setHovered(false)}
    >
      <AnimatePresence>
        {hovered && (
          <motion.span
            className="rb-dock-tooltip"
            initial={{ opacity: 0, x: "-50%", y: 6, scale: 0.92 }}
            animate={{ opacity: 1, x: "-50%", y: -4, scale: 1 }}
            exit={{ opacity: 0, x: "-50%", y: 4, scale: 0.92 }}
            transition={{ duration: 0.16 }}
          >
            {item.label}
          </motion.span>
        )}
      </AnimatePresence>
      <Icon aria-hidden="true" />
    </motion.a>
  );
}

// React Bits-inspired Dock: macOS-like proximity magnification dock for social actions.
export default function Dock({
  items,
  className = "",
  baseSize = 42,
  magnification = 58,
  distance = 115
}) {
  const mouseX = useMotionValue(Infinity);

  return (
    <nav
      className={`rb-dock ${className}`.trim()}
      aria-label="Social and contact links"
      onPointerMove={(event) => {
        if (event.pointerType === "touch") return;
        mouseX.set(event.clientX);
      }}
      onPointerLeave={() => mouseX.set(Infinity)}
    >
      {items.map((item) => (
        <DockItem
          key={item.label}
          item={item}
          mouseX={mouseX}
          baseSize={baseSize}
          magnification={magnification}
          distance={distance}
        />
      ))}
    </nav>
  );
}
