import { useEffect, useMemo, useState } from "react";

type TypewriterOptions = {
  speed?: number;
  pause?: number;
};

export const useTypewriter = (
  phrases: string[],
  options: TypewriterOptions = {}
) => {
  const { speed = 150, pause = 2000 } = options;
  const [activeIndex, setActiveIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const activePhrase = useMemo(
    () => phrases[activeIndex] ?? "",
    [phrases, activeIndex]
  );

  useEffect(() => {
    if (phrases.length === 0) {
      return;
    }

    const timeout = window.setTimeout(() => {
      if (isDeleting) {
        const nextCount = Math.max(0, visibleCount - 1);
        setVisibleCount(nextCount);
        if (nextCount === 0) {
          setIsDeleting(false);
          setActiveIndex((prev) => (prev + 1) % phrases.length);
        }
        return;
      }

      const nextCount = Math.min(activePhrase.length, visibleCount + 1);
      setVisibleCount(nextCount);
      if (nextCount === activePhrase.length) {
        setIsDeleting(true);
      }
    }, isDeleting ? speed / 1.8 : visibleCount === activePhrase.length ? pause : speed);

    return () => window.clearTimeout(timeout);
  }, [phrases, activePhrase, visibleCount, isDeleting, speed, pause]);

  return activePhrase.slice(0, visibleCount);
};
