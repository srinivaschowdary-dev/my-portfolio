
"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useScroll,
  useTransform,
} from "framer-motion";

import {
  ArrowDown,
  ArrowUpRight,
  MapPin,
  Sparkles,
} from "lucide-react";

const roles = [
  "Client Relationship Manager",
  "Operations Manager",
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 28,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: "easeOut",
    },
  },
};

export default function Hero() {
  const sectionRef = useRef(null);
  const [activeRole, setActiveRole] = useState(0);

  // Automatically animate between your existing professional roles.
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveRole((current) => (current + 1) % roles.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Scroll-based storytelling.
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, -65]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  // 3D portrait interaction.
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, {
    stiffness: 150,
    damping: 20,
  });

  const smoothRotateY = useSpring(rotateY, {
    stiffness: 150,
    damping: 20,
  });

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    rotateY.set((x - 0.5) * 12);
    rotateX.set((0.5 - y) * 12);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#101114] px-6 pb-24 pt-32 text-[#F2F3F5] lg:px-10"
    >
      {/* BACKGROUND ATMOSPHERE */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        {/* Animated blue glow */}
        <motion.div
          animate={{
            scale: [1, 1.18, 1],
            opacity: [0.12, 0.24, 0.12],
          }}
          transition={{
            duration: 9,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-64 top-0 h-[550px] w-[550px] rounded-full bg-[#8AB4F8]/20 blur-[150px]"
        />

        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            x: [0, 40, 0],
            opacity: [0.08, 0.17, 0.08],
          }}
          transition={{
            duration: 11,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-64 top-1/4 h-[600px] w-[600px] rounded-full bg-blue-500/20 blur-[160px]"
        />

        {/* Subtle grid */}
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(138,180,248,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(138,180,248,0.12) 1px, transparent 1px)",
            backgroundSize: "85px 85px",
            maskImage:
              "linear-gradient(to bottom, black, transparent 85%)",
          }}
        />

        {/* Floating light particles */}
        {[
          { left: "12%", top: "22%", delay: 0 },
          { left: "48%", top: "15%", delay: 1.2 },
          { left: "78%", top: "30%", delay: 0.6 },
          { left: "88%", top: "75%", delay: 1.8 },
          { left: "25%", top: "80%", delay: 0.9 },
        ].map((particle, index) => (
          <motion.span
            key={index}
            animate={{
              y: [0, -18, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 4 + index,
              delay: particle.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute h-1.5 w-1.5 rounded-full bg-[#8AB4F8]"
            style={{
              left: particle.left,
              top: particle.top,
            }}
          />
        ))}
      </div>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">

        {/* LEFT: INTRODUCTION */}

        <motion.div
          style={{
            y: contentY,
            opacity: contentOpacity,
          }}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="order-2 relative z-10 lg:order-1"
        >
          {/* Intro label */}
          <motion.div
            variants={itemVariants}
            className="mb-9 flex items-center gap-3"
          >
            <span className="h-px w-10 bg-[#8AB4F8]" />

            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#9298A5]">
              Welcome to my portfolio
            </p>

            <Sparkles size={14} className="text-[#8AB4F8]" />
          </motion.div>

          {/* Large typography */}
          <motion.div variants={itemVariants}>
            <p className="mb-2 text-lg font-medium tracking-wide text-[#9298A5] sm:text-xl">
              Hello, I'm
            </p>

            <h1 className="text-[clamp(3.5rem,8vw,7.4rem)] font-semibold leading-[0.91] tracking-[-0.075em]">
              Srinivas
              <br />

              <span className="bg-gradient-to-r from-[#F2F3F5] via-[#8AB4F8] to-[#A8C8FF] bg-clip-text text-transparent">
                Yalla<span className="text-[#8AB4F8]">.</span>
              </span>
            </h1>
          </motion.div>

          {/* Animated professional title */}
          <motion.div
            variants={itemVariants}
            className="mt-8 flex min-h-8 items-center gap-3"
          >
            <span className="h-2 w-2 rounded-full bg-[#8AB4F8] shadow-[0_0_12px_#8AB4F8]" />

            <div className="relative min-h-7 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.h2
                  key={activeRole}
                  initial={{ opacity: 0, y: 18, filter: "blur(5px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -18, filter: "blur(5px)" }}
                  transition={{ duration: 0.45 }}
                  className="text-base font-medium text-[#E0E3E9] sm:text-lg"
                >
                  {roles[activeRole]}
                </motion.h2>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="mt-7 max-w-xl text-base leading-8 text-[#9298A5] sm:text-lg"
          >
            I bring people, processes, and operations together to create
            better customer experiences and drive efficient business
            operations. With 3+ years of experience, I focus on relationship
            management, operational coordination, and process improvement.
          </motion.p>

          {/* Location */}
          <motion.div
            variants={itemVariants}
            className="mt-7 flex items-center gap-2 text-sm text-[#9298A5]"
          >
            <MapPin size={16} className="text-[#8AB4F8]" />
            Vijayawada, Andhra Pradesh, India
          </motion.div>

          {/* Buttons */}
          <motion.div
            variants={itemVariants}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#contact"
              data-cursor="LET'S TALK"
              whileHover={{
                y: -5,
                scale: 1.04,
                boxShadow: "0 12px 40px rgba(138,180,248,0.25)",
              }}
              whileTap={{ scale: 0.96 }}
              className="group flex items-center gap-3 rounded-full bg-[#8AB4F8] px-7 py-4 text-sm font-semibold text-[#101114] shadow-[0_0_30px_rgba(138,180,248,0.15)] transition-all duration-300"
            >
              Let's Connect

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </motion.a>

            <motion.a
              href="#experience"
              data-cursor="EXPLORE"
              whileHover={{
                y: -5,
                scale: 1.04,
                borderColor: "rgba(138,180,248,0.65)",
              }}
              whileTap={{ scale: 0.96 }}
              className="group flex items-center gap-3 rounded-full border border-[#292D36] px-7 py-4 text-sm font-medium text-[#D0D4DC] transition-colors duration-300 hover:bg-[#191C23] hover:text-white"
            >
              Explore My Work

              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </motion.a>
          </motion.div>

          {/* Bottom information */}
          <motion.div
            variants={itemVariants}
            className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-white/[0.08] pt-7"
          >
            <div>
              <p className="text-2xl font-semibold tracking-tight text-[#F2F3F5]">
                03+
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#777F8D]">
                Years experience
              </p>
            </div>

            <div className="h-9 w-px bg-white/10" />

            <div>
              <p className="text-2xl font-semibold tracking-tight text-[#F2F3F5]">
                IT
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.2em] text-[#777F8D]">
                Academic background
              </p>
            </div>

            <div className="h-9 w-px bg-white/10" />

            <motion.a
              href="#about"
              data-cursor="SCROLL"
              whileHover={{ x: 5 }}
              className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#9298A5] transition-colors hover:text-[#8AB4F8]"
            >
              Explore more
              <ArrowDown size={14} />
            </motion.a>
          </motion.div>
        </motion.div>

        {/* RIGHT: PORTRAIT */}

        <motion.div
          style={{ y: portraitY }}
          initial={{ opacity: 0, x: 45, scale: 0.94 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{
            duration: 1.1,
            delay: 0.25,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative order-1 mx-auto w-full max-w-[390px] lg:order-2 lg:ml-auto"
        >
          {/* Large atmospheric glow */}
          <motion.div
            animate={{
              scale: [1, 1.12, 1],
              opacity: [0.2, 0.38, 0.2],
            }}
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -inset-12 rounded-full bg-[#8AB4F8]/20 blur-[90px]"
          />

          {/* Decorative orbit ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 35,
              repeat: Infinity,
              ease: "linear",
            }}
            className="pointer-events-none absolute -inset-8 rounded-[2.5rem] border border-dashed border-[#8AB4F8]/20"
          />

          {/* Portrait frame */}
          <motion.div
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              rotateX: smoothRotateX,
              rotateY: smoothRotateY,
              transformPerspective: 1000,
            }}
            className="group relative z-10"
          >
            <div className="absolute -inset-3 rounded-[2rem] border border-[#8AB4F8]/20 transition-colors duration-500 group-hover:border-[#8AB4F8]/60" />

            <div
              data-cursor="PROFILE"
              className="relative aspect-[4/5] overflow-hidden rounded-[1.7rem] border border-white/10 bg-[#191C23] shadow-[0_25px_80px_rgba(0,0,0,0.5)]"
            >
              <img
                src="/images/profile.png"
                alt="Professional portrait of Srinivas Yalla"
                className="h-full w-full object-cover grayscale transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#101114] via-transparent to-transparent opacity-90" />

              {/* Image caption */}
              <div className="absolute bottom-7 left-7">
                <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/60">
                  Professional Profile
                </p>

                <p className="mt-2 text-xl font-semibold tracking-tight text-white">
                  Srinivas Yalla
                </p>

                <div className="mt-3 h-px w-12 bg-[#8AB4F8]" />
              </div>

              {/* Corner detail */}
              <div className="absolute right-5 top-5 rounded-full border border-white/20 bg-black/20 px-3 py-2 text-[9px] uppercase tracking-[0.2em] text-white/80 backdrop-blur-md">
                Portfolio · 2026
              </div>
            </div>
          </motion.div>

          {/* Floating experience card */}
          <motion.div
            animate={{ y: [0, -9, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.06, rotate: -2 }}
            className="absolute -bottom-7 -left-8 z-20 rounded-2xl border border-[#8AB4F8]/25 bg-[#191C23]/95 px-6 py-5 shadow-2xl shadow-black/40 backdrop-blur-xl"
          >
            <p className="text-3xl font-semibold tracking-tight text-[#8AB4F8]">
              03+
            </p>

            <p className="mt-1 text-[10px] uppercase tracking-[0.18em] text-[#9298A5]">
              Years of Experience
            </p>
          </motion.div>

          {/* Floating decorative card */}
          <motion.div
             animate={{
             y: [0, 10, 0],
             rotate: [0, 2, 0],
           }}
           transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
           }}
            style={{ top: "-35px",
              right: "24px",
             }}
            className="absolute z-20 hidden rounded-xl border border-white/10 bg-[#191C23]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:block"
          >
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-[#8AB4F8] shadow-[0_0_10px_#8AB4F8]" />
              <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#D0D4DC]">
                People · Process · Progress
              </p>
            </div>
          </motion.div>

          {/* Small floating accent */}
          <motion.div
            animate={{
              y: [0, -12, 0],
              rotate: [0, 90, 180],
            }}
            transition={{
              duration: 9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute -right-3 -top-8 z-20 h-12 w-12 rounded-xl border border-[#8AB4F8]/30 bg-[#8AB4F8]/10 backdrop-blur-md"
          >
            <div className="absolute inset-3 rounded-md border border-[#8AB4F8]/50" />
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom decorative line */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#8AB4F8]/30 to-transparent" />
    </section>
  );
}
