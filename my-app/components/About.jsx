
"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";

import {
  Users,
  Settings,
  Network,
  TrendingUp,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const highlights = [
  {
    title: "Client Relationship Management",
    icon: Users,
    number: "01",
  },
  {
    title: "Operations Management",
    icon: Settings,
    number: "02",
  },
  {
    title: "Vendor Coordination",
    icon: Network,
    number: "03",
  },
  {
    title: "Process Optimization",
    icon: TrendingUp,
    number: "04",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const revealVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(5px)",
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

function FocusCard({ item }) {
  const cardRef = useRef(null);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothX = useSpring(rotateX, {
    stiffness: 180,
    damping: 22,
  });

  const smoothY = useSpring(rotateY, {
    stiffness: 180,
    damping: 22,
  });

  const handleMove = (event) => {
    if (!cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    rotateY.set((x - 0.5) * 10);
    rotateX.set((0.5 - y) * 10);
  };

  const resetTilt = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  const Icon = item.icon;

  return (
    <motion.div
      ref={cardRef}
      variants={revealVariants}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      style={{
        rotateX: smoothX,
        rotateY: smoothY,
        transformPerspective: 900,
      }}
      whileHover={{
        y: -7,
        borderColor: "rgba(138,180,248,0.55)",
      }}
      className="group relative overflow-hidden rounded-2xl border border-[#292D36] bg-[#191C23] p-6 transition-colors duration-300"
    >
      {/* Hover glow */}
      <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#8AB4F8]/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div className="relative flex items-start justify-between">
        <motion.div
          whileHover={{ rotate: 8, scale: 1.08 }}
          className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#8AB4F8]/20 bg-[#8AB4F8]/[0.08] text-[#8AB4F8] transition-colors duration-300 group-hover:bg-[#8AB4F8] group-hover:text-[#101114]"
        >
          <Icon size={21} />
        </motion.div>

        <span className="text-xs tracking-widest text-[#555B67]">
          {item.number}
        </span>
      </div>

      <div className="relative mt-9 flex items-end justify-between gap-3">
        <h4 className="max-w-[210px] text-base font-medium leading-6 text-[#DCE0E8] transition-colors duration-300 group-hover:text-white">
          {item.title}
        </h4>

        <ArrowUpRight
          size={18}
          className="shrink-0 text-[#626977] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8AB4F8]"
        />
      </div>

      {/* Bottom animated line */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-[#8AB4F8] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
    </motion.div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#14161B] px-6 pt-20 pb-28 md:px-12 lg:pt-24 lg:pb-36"
    >
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#8AB4F8]/[0.06] blur-[120px]" />

      <motion.div
        animate={{
          y: [0, 25, 0],
          opacity: [0.25, 0.5, 0.25],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-blue-500/[0.05] blur-[110px]"
      />

      <div className="relative mx-auto max-w-7xl">

        {/* SECTION HEADING */}

        <motion.div
          variants={containerVariants}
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
              About Me
            </p>

            <Sparkles size={14} className="text-[#8AB4F8]" />

            <span className="ml-auto text-xs tracking-widest text-[#555B67]">
              01 / 06
            </span>
          </motion.div>

          <motion.h2
            variants={revealVariants}
            className="max-w-5xl text-3xl font-medium leading-[1.15] tracking-tight text-[#F2F3F5] sm:text-4xl md:text-5xl lg:text-6xl"
          >
            Building better relationships.
            <span className="block bg-gradient-to-r from-[#8AB4F8] to-[#A8C8FF] bg-clip-text text-transparent">
              Creating smoother operations.
            </span>
          </motion.h2>
        </motion.div>

        {/* MAIN CONTENT */}

        <div className="mt-20 grid gap-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24">

          {/* DESCRIPTION */}

          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            <div className="absolute -left-5 top-1 h-24 w-[2px] bg-gradient-to-b from-[#8AB4F8] to-transparent" />

            <p className="text-base leading-8 text-[#A0A5AF] sm:text-lg">
              I have over three years of experience in operations and client
              relationship management. My work has involved coordinating
              field operations, managing customer interactions, supporting
              vendors, and ensuring that daily business activities run
              smoothly.
            </p>

            <p className="mt-6 text-base leading-8 text-[#A0A5AF] sm:text-lg">
              With an academic background in Information Technology, I also
              bring technical knowledge and an analytical approach to
              problem-solving.
            </p>

            {/* EXPERIENCE HIGHLIGHT */}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              whileHover={{
                y: -6,
                borderColor: "rgba(138,180,248,0.5)",
              }}
              className="group mt-10 inline-flex items-center gap-5 rounded-2xl border border-[#292D36] bg-[#191C23] px-7 py-6 transition-colors duration-300"
            >
              <div className="text-5xl font-semibold tracking-tight text-[#8AB4F8]">
                03<span className="text-3xl">+</span>
              </div>

              <div>
                <p className="text-sm font-medium text-[#F2F3F5]">
                  Years of Experience
                </p>

                <p className="mt-1 text-xs text-[#9298A5]">
                  Operations & Client Relations
                </p>
              </div>

              <ArrowUpRight
                size={19}
                className="ml-2 text-[#626977] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8AB4F8]"
              />
            </motion.div>
          </motion.div>

          {/* AREAS OF FOCUS */}

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65 }}
              className="mb-8 flex items-center justify-between"
            >
              <h3 className="text-sm font-medium uppercase tracking-[0.2em] text-[#DCE0E8]">
                Areas of Focus
              </h3>

              <span className="text-xs text-[#626977]">
                What I work on
              </span>
            </motion.div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid gap-4 sm:grid-cols-2"
            >
              {highlights.map((item) => (
                <FocusCard key={item.number} item={item} />
              ))}
            </motion.div>
          </div>
        </div>

        {/* SECTION FOOTER DETAIL */}

        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="mt-24 h-px w-full origin-left bg-gradient-to-r from-[#8AB4F8]/40 via-[#292D36] to-transparent"
        />
      </div>
    </section>
  );
}
