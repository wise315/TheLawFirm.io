import { useState, useEffect, useRef, useCallback } from "react";

export const useScrollY = () => {
  const [y, setY] = useState(0);
  useEffect(() => {
    const handler = () => setY(window.scrollY);
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);
  return y;
};

export const useInView = (threshold = 0.15) => {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
};

export const useRateLimit = (cooldownMs = 30000) => {
  const [cooldown, setCooldown] = useState(false);
  const [remaining, setRemaining] = useState(0);
  const trigger = useCallback(() => {
    setCooldown(true);
    const end = Date.now() + cooldownMs;
    const tick = setInterval(() => {
      const left = Math.ceil((end - Date.now()) / 1000);
      if (left <= 0) {
        clearInterval(tick);
        setCooldown(false);
        setRemaining(0);
      } else setRemaining(left);
    }, 1000);
  }, [cooldownMs]);
  return { cooldown, remaining, trigger };
};
