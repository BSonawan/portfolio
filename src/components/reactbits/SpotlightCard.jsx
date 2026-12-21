import { forwardRef, useCallback, useRef } from "react";

// React Bits-inspired SpotlightCard: tracks cursor coordinates to render a radial glow.
const SpotlightCard = forwardRef(function SpotlightCard(
  {
    as: Element = "div",
    className = "",
    spotlightColor = "rgba(34, 211, 238, 0.16)",
    style,
    children,
    ...props
  },
  forwardedRef
) {
  const internalRef = useRef(null);

  const setRefs = useCallback(
    (node) => {
      internalRef.current = node;
      if (typeof forwardedRef === "function") {
        forwardedRef(node);
      } else if (forwardedRef) {
        forwardedRef.current = node;
      }
    },
    [forwardedRef]
  );

  const handlePointerMove = (event) => {
    if (event.pointerType === "touch") return;
    const node = internalRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty("--spotlight-x", `${event.clientX - rect.left}px`);
    node.style.setProperty("--spotlight-y", `${event.clientY - rect.top}px`);
    node.style.setProperty("--spotlight-opacity", "1");
  };

  const handlePointerLeave = () => {
    internalRef.current?.style.setProperty("--spotlight-opacity", "0");
  };

  return (
    <Element
      ref={setRefs}
      className={`rb-spotlight-card ${className}`.trim()}
      style={{
        "--spotlight-x": "50%",
        "--spotlight-y": "50%",
        "--spotlight-opacity": 0,
        "--spotlight-color": spotlightColor,
        ...style
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...props}
    >
      {children}
    </Element>
  );
});

export default SpotlightCard;
