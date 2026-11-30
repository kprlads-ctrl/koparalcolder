type HeadingProps = {
  as?: "h1" | "h2" | "h3";
  text: string;
  accent?: string;
  className?: string;
  underline?: boolean;
};

export function AnimatedHeading({ as: Heading = "h2", text, accent, className = "", underline = true }: HeadingProps) {
  return <Heading className={`animated-heading ${className}`} data-heading-reveal>
    <span className="sr-only">{text}{accent && " " + accent}</span>
    <span className="animated-heading-visual" aria-hidden="true">
      {text.split(/\s+/).map((word, index) => <span key={index} className="heading-word"><span data-heading-word>{word}</span></span>)}
      {accent && <em className="heading-accent">{accent.split(/\s+/).map((word, index) => <span key={index} className="heading-word"><span data-heading-word>{word}</span></span>)}</em>}
    </span>
    {underline && <span className="heading-rule" aria-hidden="true" data-heading-rule />}
  </Heading>;
}

export function AnimatedLine({ className = "", vertical = false }: { className?: string; vertical?: boolean }) {
  return <span className={`animated-line ${vertical ? "animated-line-vertical" : ""} ${className}`} aria-hidden="true"><span data-scroll-line={vertical ? "vertical" : "horizontal"} /></span>;
}
