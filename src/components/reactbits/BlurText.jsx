import { motion, useReducedMotion } from "framer-motion";
import { useMemo } from "react";

// React Bits-inspired BlurText: smoothly reveals words from blur to sharp focus on scroll.
export default function BlurText({
  text = "",
  className = "",
  delay = 45,
  animateBy = "words",
  direction = "bottom",
  as: Tag = "span"
}) {
  const reduceMotion = useReducedMotion();

  const segments = useMemo(() => {
    if (!text) return [];
    return animateBy === "letters" ? Array.from(text) : text.split(" ");
  }, [animateBy, text]);

  if (reduceMotion) {
    return <Tag className={className}>{text}</Tag>;
  }

  const yOffset = direction === "top" ? -16 : 16;

  return (
    <Tag className={`rb-blur-text ${className}`.trim()}>
      {segments.map((segment, index) => (
        <motion.span
          key={`${segment}-${index}`}
          className="rb-blur-segment"
          initial={{ filter: "blur(10px)", opacity: 0, y: yOffset }}
          whileInView={{ filter: "blur(0px)", opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.55,
            delay: index * (delay / 1000),
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          {segment === " " ? "\u00A0" : segment}
          {animateBy === "words" && index < segments.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </Tag>
  );
}
