type Direction = "up" | "down" | "left" | "right" | "none";

interface FadeInOptions {
  direction?: Direction;
  delay?: number;
}

export const fadeIn = (direction: Direction = "none", delay: number = 0) => {
  return {
    hidden: {
      y: direction === "up" ? 50 : direction === "down" ? -50 : 0,
      opacity: 0,
      x: direction === "left" ? 50 : direction === "right" ? -50 : 0,
    },
    show: {
      y: 0,
      x: 0,
      opacity: 1,
      transition: {
        type: "tween" as const,
        duration: 1,
        delay,
        ease: [0.25, 0.25, 0.25, 0.75] as const,
      },
    },
  };
};
