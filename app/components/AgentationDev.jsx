"use client";

import { Agentation } from "agentation";
import { useEffect, useState } from "react";

function isTypingTarget(target) {
  if (!(target instanceof HTMLElement)) return false;
  const tag = target.tagName;
  return (
    tag === "INPUT" ||
    tag === "TEXTAREA" ||
    tag === "SELECT" ||
    target.isContentEditable
  );
}

export default function AgentationDev() {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.defaultPrevented || e.isComposing || e.altKey || e.metaKey || e.ctrlKey) {
        return;
      }
      if (e.repeat) return;
      if (e.key !== "a" && e.key !== "A") return;

      const target = e.composedPath()[0] ?? e.target;
      if (isTypingTarget(target)) return;

      e.preventDefault();
      setHidden((value) => !value);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  if (hidden) return null;

  return <Agentation />;
}