
"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import {
  BriefcaseBusiness,
  Code2,
  Brain,
  ArrowUpRight,
  Check,
} from "lucide-react";

const skillGroups = [
  {
    number: "01",
    title: "Management",
    description: "Managing people, relationships and business operations.",
    icon: BriefcaseBusiness,
    skills: [
      "Client Relationship Management",
      "Operations Management",
      "Customer Service",
      "Team Coordination",
      "Vendor Management",
      "Process Optimization",
    ],
  },
  {
    number: "02",
    title: "Technical",
    description: "Technical tools and programming fundamentals.",
    icon: Code2,
    skills: [
      "MS Excel",
      "MS Word",
      "PowerPoint",
      "Python",
      "SQL",
      "C Programming",
      "Java Fundamentals",
    ],
  },
  {
    number: "03",
    title: "Professional",
    description: "Essential skills for effective workplace performance.",
    icon: Brain,
    skills: [
      "Communication",
      "Problem Solving",
      "Time Management",
      "Leadership",
    ],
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

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 35,
    filter: "blur(8px)",
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.7,
      ease: "easeOut",
    },
  },
};

function SkillCard({ group }) {
  const cardRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [5, -5]), {
    stiffness: 180,
    damping: 20,
  });

  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-5, 5]), {
    stiffness: 180,
    damping: 20,
  });

  const glowX = useSpring(useMotionValue(50), {
    stiffness: 180,
    damping: 25,
  });

  const glowY = useSpring(useMotionValue(50), {
    stiffness: 180,
    damping: 25,
  });

  const Icon = group.icon;

  const handleMouseMove = (event) => {
    if (!cardRef.current || window.matchMedia("(pointer: coarse)").matches) {
      return;
    }

    const rect = cardRef.current.getBoundingClientRect();

    const x = (event.clientX - rect.left) / rect.width;
    const y = (event.clientY - rect.top) / rect.height;

    mouseX.set(x - 0.5);
    mouseY.set(y - 0.5);

    glowX.set(x * 100);
    glowY.set(y * 100);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    glowX.set(50);
    glowY.set(50);
  };

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      whileHover={{ y: -7 }}
      className="group relative overflow-hidden rounded-3xl border border-[#292D36] bg-[#191C23] p-7 transition-colors duration-500 hover:border-[#8AB4F8]/50 md:p-8"
    >
      {/* Mouse-follow glow */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: useTransform(
            [glowX, glowY],
            ([x, y]) =>
              `radial-gradient(circle at ${x}% ${y}%, rgba(138,180,248,0.13), transparent 45%)`
          ),
        }}
      />

      {/* Background accent */}
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#8AB4F8]/[0.06] blur-[65px] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Card header */}
      <div className="relative flex items-start justify-between">
        <motion.div
          whileHover={{ rotate: 8, scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#8AB4F8]/20 bg-[#8AB4F8]/[0.08] text-[#8AB4F8] transition-colors duration-300 group-hover:bg-[#8AB4F8] group-hover:text-[#101114]"
        >
          <Icon size={25} />
        </motion.div>

        <span className="text-xs tracking-[0.2em] text-[#626977]">
          {group.number}
        </span>
      </div>

      {/* Category title */}
      <div className="relative mt-8">
        <h3 className="text-2xl font-semibold text-[#F2F3F5]">
          {group.title}
        </h3>

        <p className="mt-3 min-h-[48px] text-sm leading-6 text-[#9298A5]">
          {group.description}
        </p>
      </div>

      {/* Skill count */}
      <div className="relative mt-7 flex items-center justify-between border-b border-[#292D36] pb-4">
        <span className="text-xs uppercase tracking-widest text-[#777F8D]">
          Skills
        </span>

        <span className="text-sm font-medium text-[#8AB4F8]">
          {String(group.skills.length).padStart(2, "0")} Areas
        </span>
      </div>

      {/* Individual skills */}
      <div className="relative mt-6 space-y-3">
        {group.skills.map((skill, index) => (
          <motion.div
            key={skill}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{
              duration: 0.45,
              delay: index * 0.06,
            }}
            className="group/skill flex items-center gap-3 rounded-xl px-3 py-2.5 transition-all duration-300 hover:bg-[#8AB4F8]/[0.07]"
          >
            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#8AB4F8]/[0.08] text-[#8AB4F8] transition-colors group-hover/skill:bg-[#8AB4F8] group-hover/skill:text-[#101114]">
              <Check size={13} />
            </div>

            <span className="text-sm leading-5 text-[#A0A5AF] transition-colors group-hover/skill:text-[#F2F3F5]">
              {skill}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#8AB4F8] transition-all duration-700 group-hover:w-full" />

      <ArrowUpRight
        size={18}
        className="absolute bottom-7 right-7 text-[#626977] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8AB4F8]"
      />
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative overflow-hidden bg-[#14161B] px-6 py-28 md:px-12"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#8AB4F8]/[0.04] blur-[120px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#8AB4F8]/[0.03] blur-[110px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#8AB4F8]" />

            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#9298A5]">
              What I Bring
            </p>

            <span className="ml-auto text-xs tracking-widest text-[#555B67]">
              03 / 06
            </span>
          </div>

          <h2 className="text-3xl font-medium tracking-tight text-[#F2F3F5] md:text-5xl">
            Skills & Expertise
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#9298A5]">
            A combination of management capabilities, technical knowledge
            and professional skills that support my approach to work.
          </p>
        </motion.div>

        {/* Skill cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="mt-16 grid gap-6 lg:grid-cols-3"
        >
          {skillGroups.map((group) => (
            <SkillCard key={group.number} group={group} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
