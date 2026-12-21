import { motion, useReducedMotion } from "framer-motion";

const variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] }
  }
};

export default function AnimatedSection({ id, className = "", children }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className={`section-shell ${className}`.trim()}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: "some" }}
      variants={variants}
    >
      {children}
    </motion.section>
  );
}
