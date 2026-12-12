import { useEffect, useRef, useState, type ReactNode } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useInView<T extends Element>(threshold = 0.15) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold, rootMargin: '0px 0px -40px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

/** Fades its children up the first time they scroll into view. */
export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>();
  return (
    <div
      ref={ref}
      style={{ transitionDelay: inView && delay ? `${delay}ms` : undefined }}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

/** Counts from 0 up to `end` once the number becomes visible. */
export function CountUp({
  end,
  prefix = '',
  suffix = '',
  duration = 1400,
}: {
  end: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
}) {
  const { ref, inView } = useInView<HTMLSpanElement>(0.4);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion()) {
      setValue(end);
      return;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      setValue(Math.round(end * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, end, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {value}
      {suffix}
    </span>
  );
}

/** Small green "live" dot. */
export function PulseDot() {
  return (
    <span className="relative flex h-2.5 w-2.5 shrink-0">
      <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-60 animate-ping" />
      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
    </span>
  );
}

/**
 * Renders a string with light markup:
 *   **tech**   -> bold
 *   ==metric== -> bold with a highlighter stroke
 */
export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|==[^=]+==)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={i} className="font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          );
        }
        if (part.startsWith('==') && part.endsWith('==')) {
          return (
            <strong key={i} className="mark-hl font-semibold text-ink">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

/** "01 —— Experience" label, a big title ending in an amber period, optional intro. */
export function SectionHeading({
  index,
  label,
  title,
  intro,
  dark = false,
  className = 'mb-14 sm:mb-16',
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      <p
        className={`mb-5 flex items-center gap-3 font-mono text-xs sm:text-sm uppercase tracking-[0.18em] ${
          dark ? 'text-mist' : 'text-ink-muted'
        }`}
      >
        <span className={dark ? 'text-accent' : 'text-accent-deep'}>{index}</span>
        <span className={`h-px w-10 ${dark ? 'bg-mist/40' : 'bg-ink/25'}`} />
        {label}
      </p>
      <h2 className="font-display text-[2.5rem] sm:text-[clamp(2.75rem,5.4vw,4.75rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
        {title}
        <span className="text-accent">.</span>
      </h2>
      {intro && (
        <p className={`mt-6 max-w-2xl text-lg leading-relaxed ${dark ? 'text-mist' : 'text-ink-muted'}`}>{intro}</p>
      )}
    </Reveal>
  );
}

/** Plus/minus symbol for <details> summaries (parent needs the `group/details` class). */
export function DisclosureIcon() {
  return (
    <span
      aria-hidden="true"
      className="relative h-4 w-4 shrink-0 before:absolute before:left-0 before:top-[7px] before:h-0.5 before:w-4 before:bg-current after:absolute after:left-0 after:top-[7px] after:h-0.5 after:w-4 after:rotate-90 after:bg-current after:transition-transform group-open/details:after:rotate-0"
    />
  );
}
