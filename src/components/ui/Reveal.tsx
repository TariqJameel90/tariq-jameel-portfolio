import type { CSSProperties, ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Gentle fade-up entrance using CSS only, so content is never left
 * invisible if JavaScript or IntersectionObserver does not run.
 * Fully disabled for reduced-motion users in globals.css.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const style: CSSProperties | undefined =
    delay > 0 ? { animationDelay: `${delay}s` } : undefined;
  return (
    <div className={`reveal${className ? ` ${className}` : ""}`} style={style}>
      {children}
    </div>
  );
}
