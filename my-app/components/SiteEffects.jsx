
"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useScroll,
} from "framer-motion";

export default function SiteEffects() {
  const { scrollYProgress } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);
  const [label, setLabel] = useState("");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  const springX = useSpring(x, {
    stiffness: 450,
    damping: 32,
    mass: 0.5,
  });

  const springY = useSpring(y, {
    stiffness: 450,
    damping: 32,
    mass: 0.5,
  });

  useEffect(() => {
    const media = window.matchMedia("(pointer: fine)");

    const update = () => {
      setEnabled(media.matches && !shouldReduceMotion);
    };

    update();
    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, [shouldReduceMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);

      const target =
        event.target instanceof Element
          ? event.target.closest("a, button, [data-cursor]")
          : null;

      if (target) {
        setHovering(true);
        setLabel(target.dataset.cursor || "");
      } else {
        setHovering(false);
        setLabel("");
      }
    };

    const handleLeave = () => {
      setVisible(false);
      setHovering(false);
      setLabel("");
    };

    window.addEventListener("mousemove", handleMove);
    document.documentElement.addEventListener("mouseleave", handleLeave);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.documentElement.removeEventListener("mouseleave", handleLeave);
    };
  }, [enabled, x, y]);

  return (
    <>
      {/* PREMIUM SCROLL PROGRESS */}

      <motion.div
        className="fixed left-0 top-0 z-[100] h-[3px] w-full origin-left bg-gradient-to-r from-[#8AB4F8] via-[#A8C8FF] to-white shadow-[0_0_12px_rgba(138,180,248,0.65)]"
        style={{ scaleX: scrollYProgress }}
      />

      {/* MOUSE FOLLOW SPOTLIGHT */}

      {enabled && visible && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed left-0 top-0 z-[5] h-[500px] w-[500px] rounded-full"
          style={{
            x: springX,
            y: springY,
            translateX: "-50%",
            translateY: "-50%",
            background:
              "radial-gradient(circle, rgba(138,180,248,0.10) 0%, rgba(138,180,248,0.045) 35%, transparent 70%)",
          }}
        />
      )}

      {/* INTERACTIVE CUSTOM CURSOR */}

      {enabled && visible && (
        <>
          {/* Soft glow */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[110] rounded-full bg-[#8AB4F8]/15 blur-xl"
            animate={{
              width: hovering ? 75 : 35,
              height: hovering ? 75 : 35,
              opacity: hovering ? 0.9 : 0.5,
            }}
            transition={{ duration: 0.25 }}
            style={{
              x: springX,
              y: springY,
              translateX: "-50%",
              translateY: "-50%",
            }}
          />

          {/* Outer ring */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[111] flex items-center justify-center rounded-full border border-[#8AB4F8]/80"
            animate={{
              width: hovering ? 64 : 30,
              height: hovering ? 64 : 30,
              backgroundColor: hovering
                ? "rgba(138,180,248,0.10)"
                : "rgba(138,180,248,0)",
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 22,
            }}
            style={{
              x: springX,
              y: springY,
              translateX: "-50%",
              translateY: "-50%",
            }}
          >
            {label && (
              <motion.span
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                className="whitespace-nowrap text-[9px] font-medium tracking-wider text-[#F2F3F5]"
              >
                {label}
              </motion.span>
            )}
          </motion.div>

          {/* Center dot */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none fixed left-0 top-0 z-[112] h-2 w-2 rounded-full bg-[#8AB4F8] shadow-[0_0_12px_#8AB4F8]"
            style={{
              x,
              y,
              translateX: "-50%",
              translateY: "-50%",
            }}
          />
        </>
      )}
    </>
  );
}
