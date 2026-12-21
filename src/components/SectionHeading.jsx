import BlurText from "./reactbits/BlurText";
import ShinyText from "./reactbits/ShinyText";

export default function SectionHeading({ kicker, title, align = "left" }) {
  return (
    <div className={`section-heading ${align === "center" ? "mx-auto text-center" : ""}`}>
      <p className="section-kicker">
        <ShinyText text={kicker} speed={4.5} />
      </p>
      <h2>
        <BlurText text={title} delay={42} animateBy="words" />
      </h2>
    </div>
  );
}
