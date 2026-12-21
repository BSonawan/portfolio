import { useReducedMotion } from "framer-motion";

// React Bits-inspired ShinyText: luminous sweep across kickers and highlight labels.
export default function ShinyText({
  text,
  children,
  className = "",
  speed = 4,
  disabled = false
}) {
  const reduceMotion = useReducedMotion();
  const content = text ?? children;
  const isDisabled = disabled || reduceMotion;

  return (
    <span
      className={`rb-shiny-text ${isDisabled ? "is-disabled" : ""} ${className}`.trim()}
      style={{ "--shiny-duration": `${speed}s` }}
    >
      {content}
    </span>
  );
}
