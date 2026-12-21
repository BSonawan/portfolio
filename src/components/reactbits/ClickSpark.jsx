import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef } from "react";

const SPARK_COLORS = ["#22d3ee", "#3b82f6", "#a855f7", "#67e8f9"];

// React Bits-inspired ClickSpark: emits a crisp radial spark burst on pointer clicks.
export default function ClickSpark({
  children,
  sparkSize = 10,
  sparkRadius = 24,
  sparkCount = 8,
  duration = 420
}) {
  const canvasRef = useRef(null);
  const sparksRef = useRef([]);
  const rafRef = useRef(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (reduceMotion) return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, [reduceMotion]);

  const draw = useCallback(
    (timestamp) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (!canvas || !ctx) return;

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

      sparksRef.current = sparksRef.current.filter((spark) => {
        const elapsed = timestamp - spark.startTime;
        if (elapsed >= duration) return false;

        const progress = elapsed / duration;
        const eased = 1 - Math.pow(1 - progress, 3);
        const distance = eased * sparkRadius;
        const lineLength = sparkSize * (1 - eased);

        const x1 = spark.x + distance * Math.cos(spark.angle);
        const y1 = spark.y + distance * Math.sin(spark.angle);
        const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle);
        const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle);

        ctx.strokeStyle = spark.color;
        ctx.globalAlpha = 1 - progress;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();

        return true;
      });

      ctx.globalAlpha = 1;

      if (sparksRef.current.length > 0) {
        rafRef.current = window.requestAnimationFrame(draw);
      } else {
        rafRef.current = null;
      }
    },
    [duration, sparkRadius, sparkSize]
  );

  useEffect(() => {
    if (reduceMotion) return undefined;

    const handlePointerDown = (event) => {
      if (event.button !== 0) return;
      const now = performance.now();
      const newSparks = Array.from({ length: sparkCount }, (_, index) => ({
        x: event.clientX,
        y: event.clientY,
        angle: (2 * Math.PI * index) / sparkCount + (Math.random() - 0.5) * 0.2,
        color: SPARK_COLORS[index % SPARK_COLORS.length],
        startTime: now
      }));
      sparksRef.current.push(...newSparks);
      if (!rafRef.current) {
        rafRef.current = window.requestAnimationFrame(draw);
      }
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [draw, reduceMotion, sparkCount]);

  return (
    <>
      {!reduceMotion && <canvas ref={canvasRef} className="rb-click-spark" aria-hidden="true" />}
      {children}
    </>
  );
}
