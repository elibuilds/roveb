'use client'

import { motion, useReducedMotion } from "motion/react";

type WordRevealProps = {
  text: string;
  className?: string;
  delay?: number;
  wordDelay?: number;
};

export default function WordReveal({
  text,
  className,
  delay = 0,
  wordDelay = 0.04,
}: WordRevealProps) {
  const shouldReduceMotion = useReducedMotion();
  const words = text.split(" ");

  if (shouldReduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.6 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: delay,
            staggerChildren: wordDelay,
          },
        },
      }}
    >
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          className="inline-block"
          variants={{
            hidden: { opacity: 0, y: "0.7em" },
            visible: {
              opacity: 1,
              y: "0em",
              transition: { duration: 0.55, ease: "easeOut" },
            },
          }}
        >
          {word}
          {index < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </motion.span>
  );
}
