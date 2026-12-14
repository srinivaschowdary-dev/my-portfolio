
"use client";

import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useMotionValue,
} from "framer-motion";

import {
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const responsibilities = [
  "Coordinated daily operations and field activities.",
  "Managed customer communication and service requests.",
  "Supported reports, invoices, and project documentation.",
  "Coordinated with suppliers and external vendors.",
];

const revealVariants = {
  hidden: {
    opacity: 0,
    y: 30,
    filter: "blur(4px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function ResponsibilityCard({ item, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{
        duration: 0.6,
        delay: index * 0.12,
      }}
      whileHover={{ x: 5, borderColor: "rgba(138,180,248,0.4)" }}
      className="group flex items-start gap-3 rounded-xl border border-[#292D36] bg-[#101114]/60 p-4 transition-colors duration-300"
    >
      <CheckCircle2
        size={18}
        className="mt-0.5 shrink-0 text-[#8AB4F8] transition-transform duration-300 group-hover:scale-110"
      />

      <p className="text-sm leading-6 text-[#A0A5AF] transition-colors group-hover:text-[#F2F3F5]">
        {item}
      </p>
    </motion.div>
  );
}

export default function Experience() {
  const timelineRef = useRef(null);
  const cardRef = useRef(null);

  const [cardHovered, setCardHovered] = useState(false);

  // Timeline scroll progress
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 55%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 25,
    restDelta: 0.001,
  });

  // 3D card tilt
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothX = useSpring(rotateX, {
    stiffness: 150,
    damping: 22,
  });

  const smoothY = useSpring(rotateY, {
    stiffness: 150,
    damping: 22,
  });

  const handleMouseMove = (event) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    rotateY.set((x - 0.5) * 5);
    rotateX.set((0.5 - y) * 5);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
    setCardHovered(false);
  };

  return (
    <section
      id="experience"
      className="relative overflow-hidden bg-[#101114] px-6 py-28 md:px-12 lg:py-36"
    >
      {/* BACKGROUND ATMOSPHERE */}

      <div className="pointer-events-none absolute -left-40 top-1/3 h-96 w-96 rounded-full bg-[#8AB4F8]/[0.06] blur-[120px]" />

      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.12, 0.22, 0.12],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-blue-500/[0.06] blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl">

        {/* SECTION HEADING */}

        <motion.div
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.15 },
            },
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.div
            variants={revealVariants}
            className="mb-5 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-[#8AB4F8]" />

            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#9298A5]">
              Career Journey
            </p>

            <Sparkles size={14} className="text-[#8AB4F8]" />

            <span className="ml-auto text-xs tracking-widest text-[#555B67]">
              02 / 06
            </span>
          </motion.div>

          <motion.h2
            variants={revealVariants}
            className="text-3xl font-medium tracking-tight text-[#F2F3F5] sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Professional
            <span className="text-[#8AB4F8]"> Experience.</span>
          </motion.h2>

          <motion.p
            variants={revealVariants}
            className="mt-5 max-w-xl text-sm leading-7 text-[#9298A5] md:text-base"
          >
            My professional journey in business operations, customer
            relationships, and coordination.
          </motion.p>
        </motion.div>

        {/* TIMELINE */}

        <div
          ref={timelineRef}
          className="relative mt-20 grid gap-8 md:grid-cols-[0.35fr_1.65fr] md:gap-16"
        >
          {/* TIMELINE TRACK */}

          <div className="absolute bottom-0 left-[7px] top-0 w-px bg-[#292D36] md:left-[calc(35%-32px)]">
            <motion.div
              style={{
                scaleY,
                transformOrigin: "top",
              }}
              className="relative h-full w-full bg-gradient-to-b from-[#8AB4F8] via-[#8AB4F8] to-transparent"
            />

            <motion.div
              style={{ top: `${scrollYProgress.get() * 100}%` }}
              className="absolute left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-[#8AB4F8] shadow-[0_0_18px_#8AB4F8]"
            />
          </div>

          {/* DATE COLUMN */}

          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
            className="relative pl-10 md:pl-0"
          >
            <div className="absolute left-0 top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#8AB4F8] bg-[#101114] shadow-[0_0_15px_rgba(138,180,248,0.4)] md:left-auto md:right-[-40px]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#8AB4F8]" />
            </div>

            <div className="md:sticky md:top-32">
              <div className="flex items-center gap-2 text-[#8AB4F8]">
                <CalendarDays size={16} />

                <span className="text-xs font-medium uppercase tracking-wider">
                  Employment Period
                </span>
              </div>

              <p className="mt-4 text-lg font-medium leading-7 text-[#F2F3F5]">
                September 2022

                <span className="block text-[#9298A5]">
                  February 2026
                </span>
              </p>

              <p className="mt-4 text-sm text-[#777F8D]">
                Family-owned business
              </p>

              <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#8AB4F8]/20 bg-[#8AB4F8]/[0.06] px-3 py-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8AB4F8]" />

                <span className="text-[10px] uppercase tracking-wider text-[#AAB8CC]">
                  Professional Experience
                </span>
              </div>
            </div>
          </motion.div>

          {/* EXPERIENCE CARD */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative pl-10 md:pl-0"
          >
            <motion.div
              ref={cardRef}
              onMouseMove={(event) => {
                handleMouseMove(event);
                setCardHovered(true);
              }}
              onMouseLeave={resetTilt}
              style={{
                rotateX: smoothX,
                rotateY: smoothY,
                transformPerspective: 1200,
              }}
              className="group relative overflow-hidden rounded-3xl border border-[#292D36] bg-[#191C23] p-7 shadow-[0_25px_80px_rgba(0,0,0,0.2)] transition-colors duration-500 hover:border-[#8AB4F8]/45 md:p-10"
            >
              {/* Card lighting */}
              <motion.div
                animate={{
                  opacity: cardHovered ? 0.18 : 0.06,
                }}
                transition={{ duration: 0.3 }}
                className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-[#8AB4F8] blur-[90px]"
              />

              {/* Role header */}
              <div className="relative flex items-start justify-between gap-5">
                <div>
                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.08 }}
                    className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-[#8AB4F8]/20 bg-[#8AB4F8]/[0.08] text-[#8AB4F8]"
                  >
                    <BriefcaseBusiness size={22} />
                  </motion.div>

                  <h3 className="text-2xl font-semibold tracking-tight text-[#F2F3F5] md:text-3xl">
                    Operations Manager
                  </h3>

                  <p className="mt-2 text-base font-medium text-[#8AB4F8]">
                    CP Borewells
                  </p>
                </div>

                <motion.div
                  whileHover={{ rotate: 45 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-full border border-white/10 p-3 text-[#626977] transition-colors group-hover:text-[#8AB4F8]"
                >
                  <ArrowUpRight size={21} />
                </motion.div>
              </div>

              {/* Description */}
              <p className="relative mt-8 max-w-2xl text-sm leading-8 text-[#A0A5AF] md:text-base">
                Managed daily business operations, field coordination, and
                client relationships. Handled customer inquiries, quotations,
                service requests, follow-ups, and issue resolution while
                coordinating with suppliers and vendors.
              </p>

              {/* RESPONSIBILITIES */}

              <div className="relative mt-10">
                <div className="mb-6 flex items-center justify-between">
                  <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#DCE0E8]">
                    Key Responsibilities
                  </h4>

                  <span className="text-xs text-[#626977]">
                    04 Areas
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {responsibilities.map((item, index) => (
                    <ResponsibilityCard
                      key={item}
                      item={item}
                      index={index}
                    />
                  ))}
                </div>
              </div>

              {/* BOTTOM ACCENT */}

              <div className="absolute bottom-0 left-0 h-[2px] w-full origin-left scale-x-0 bg-gradient-to-r from-[#8AB4F8] to-transparent transition-transform duration-700 group-hover:scale-x-100" />
            </motion.div>
          </motion.div>
        </div>

        {/* SECTION DIVIDER */}

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-28 h-px w-full origin-left bg-gradient-to-r from-[#8AB4F8]/30 via-[#292D36] to-transparent"
        />
      </div>
    </section>
  );
}
