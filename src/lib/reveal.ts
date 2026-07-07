import type { CSSProperties } from "react";

export function revealDelay(index: number, step = 90, offset = 0): CSSProperties {
  return {
    "--stagger-delay": `${offset + index * step}ms`,
  } as CSSProperties;
}
