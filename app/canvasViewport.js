import { useCallback, useEffect } from "react";

/** Keep the element inside the window horizontally only; vertical scroll is allowed. */
export function clampPositionInViewport(x, y, width) {
  if (typeof window === "undefined") {
    return { x, y };
  }

  const vw = window.innerWidth;
  const minX = width > vw ? vw - width : 0;
  const maxX = Math.max(minX, vw - width);

  return {
    x: Math.min(Math.max(x, minX), maxX),
    y,
  };
}

export function useKeepInViewport(position, setPosition, width) {
  const sync = useCallback(() => {
    if (width <= 0) return;
    const next = clampPositionInViewport(position.x, position.y, width);
    if (next.x !== position.x) {
      setPosition(next);
    }
  }, [position.x, position.y, width, setPosition]);

  useEffect(() => {
    sync();
  }, [sync]);

  useEffect(() => {
    window.addEventListener("resize", sync);
    return () => window.removeEventListener("resize", sync);
  }, [sync]);
}