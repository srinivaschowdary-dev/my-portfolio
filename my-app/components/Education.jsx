
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  GraduationCap,
  Award,
  CalendarDays,
  ArrowUpRight,
  CheckCircle2,
  BookOpen,
  ChevronDown,
} from "lucide-react";

const education = [
  {
    degree: "B.Tech – Information Technology",
    institution: "NRI Institute of Technology",
    year: "2022",
    result: "CGPA 9.1 / 10",
    featured: true,
  },
  {
    degree: "Intermediate",
    institution: "Sri Chaitanya Junior College",
    year: "2018",
    result: "88%",
  },
  {
    degree: "Secondary School Certificate",
    institution: "SSC",
    year: "2016",
    result: "CGPA 8.8 / 10",
  },
];

const certifications = [
  {
    title: "Joy of Computing Using Python",
    provider: "NPTEL",
    number: "01",
  },
  {
    title: "Programming Through C",
    provider: "NPTEL",
    number: "02",
  },
  {
    title: "Fundamentals of Java",
    provider: "NPTEL",
    number: "03",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.13,
    },
  },
};

const revealVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Education() {
  const [activeYear, setActiveYear] = useState(null);

  const toggleYear = (index) => {
    setActiveYear((current) => (current === index ? null : index));
  };

  return (
    <section
      id="education"
      className="relative overflow-hidden bg-[#101114] px-6 py-28 md:px-12"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-[#8AB4F8]/[0.04] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#8AB4F8]" />

            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#9298A5]">
              Academic Background
            </p>

            <span className="ml-auto text-xs tracking-widest text-[#555B67]">
              04 / 06
            </span>
          </div>

          <h2 className="text-3xl font-medium tracking-tight text-[#F2F3F5] md:text-5xl">
            Education & Certifications
          </h2>

          <p className="mt-5 max-w-xl text-sm leading-7 text-[#9298A5]">
            My academic journey and additional learning in programming
            and technology.
          </p>
        </motion.div>

        {/* Main Grid */}
        <div className="mt-16 grid gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Education Timeline */}
          <div>
            <div className="mb-9 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8AB4F8]/20 bg-[#8AB4F8]/[0.08] text-[#8AB4F8]">
                <GraduationCap size={21} />
              </div>

              <h3 className="text-lg font-semibold text-[#F2F3F5]">
                Education
              </h3>
            </div>

            <div className="relative">
              {/* Timeline Track */}
              <div className="absolute bottom-5 left-[7px] top-5 w-px bg-[#292D36]" />

              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.15 }}
                className="space-y-8"
              >
                {education.map((item, index) => {
                  const isOpen = activeYear === index;

                  return (
                    <motion.div
                      key={item.degree}
                      variants={revealVariants}
                      className="group relative pl-10"
                    >
                      {/* Timeline Dot */}
                      <div className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#8AB4F8] bg-[#101114] transition-shadow duration-300 group-hover:shadow-[0_0_14px_rgba(138,180,248,0.5)]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#8AB4F8]" />
                      </div>

                      {/* Clickable Education Card */}
                      <motion.button
                        type="button"
                        onClick={() => toggleYear(index)}
                        aria-expanded={isOpen}
                        whileHover={{ x: 5 }}
                        transition={{ duration: 0.25 }}
                        className={`w-full rounded-2xl border p-6 text-left transition-all duration-300 ${
                          item.featured
                            ? "border-[#8AB4F8]/30 bg-[#191C23]"
                            : "border-[#292D36] bg-[#15171D] hover:border-[#8AB4F8]/30"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h4 className="text-base font-semibold leading-6 text-[#F2F3F5]">
                              {item.degree}
                            </h4>

                            <p className="mt-2 text-sm text-[#9298A5]">
                              {item.institution}
                            </p>
                          </div>

                          <motion.div
                            animate={{ rotate: isOpen ? 180 : 0 }}
                            transition={{ duration: 0.25 }}
                            className="mt-1 shrink-0 text-[#8AB4F8]"
                          >
                            <ChevronDown size={18} />
                          </motion.div>
                        </div>

                        {/* Hidden Year */}
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0, y: -5 }}
                              animate={{ opacity: 1, height: "auto", y: 0 }}
                              exit={{ opacity: 0, height: 0, y: -5 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="mt-5 flex items-center gap-2 border-t border-[#292D36] pt-4 text-sm text-[#8AB4F8]">
                                <CalendarDays size={15} />
                                <span>Year: {item.year}</span>
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* Academic Result */}
                        <div className="mt-5 flex items-center justify-between border-t border-[#292D36] pt-4">
                          <span className="text-xs uppercase tracking-widest text-[#777F8D]">
                            Academic Result
                          </span>

                          <span className="text-sm font-semibold text-[#8AB4F8]">
                            {item.result}
                          </span>
                        </div>
                      </motion.button>
                    </motion.div>
                  );
                })}
              </motion.div>
            </div>
          </div>

          {/* Certifications */}
          <div>
            <div className="mb-9 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#8AB4F8]/20 bg-[#8AB4F8]/[0.08] text-[#8AB4F8]">
                <Award size={21} />
              </div>

              <h3 className="text-lg font-semibold text-[#F2F3F5]">
                Certifications
              </h3>
            </div>

            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="space-y-4"
            >
              {certifications.map((certificate) => (
                <motion.div
                  key={certificate.number}
                  variants={revealVariants}
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                  className="group relative overflow-hidden rounded-2xl border border-[#292D36] bg-[#191C23] p-6 transition-colors duration-300 hover:border-[#8AB4F8]/50"
                >
                  <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#8AB4F8]/[0.07] blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                  <div className="relative flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#8AB4F8]/20 bg-[#8AB4F8]/[0.08] text-[#8AB4F8] transition-all duration-300 group-hover:bg-[#8AB4F8] group-hover:text-[#101114]">
                      <BookOpen size={21} />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs tracking-widest text-[#626977]">
                          CERTIFICATION {certificate.number}
                        </span>

                        <ArrowUpRight
                          size={17}
                          className="shrink-0 text-[#626977] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8AB4F8]"
                        />
                      </div>

                      <h4 className="mt-3 text-base font-medium leading-6 text-[#F2F3F5]">
                        {certificate.title}
                      </h4>

                      <div className="mt-3 flex items-center gap-2">
                        <CheckCircle2
                          size={14}
                          className="text-[#8AB4F8]"
                        />

                        <span className="text-xs text-[#9298A5]">
                          {certificate.provider}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#8AB4F8] transition-all duration-500 group-hover:w-full" />
                </motion.div>
              ))}
            </motion.div>

            {/* Learning Note */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-6 flex items-start gap-3 rounded-2xl border border-[#292D36] bg-[#15171D] p-5"
            >
              <BookOpen
                size={18}
                className="mt-0.5 shrink-0 text-[#8AB4F8]"
              />

              <p className="text-sm leading-6 text-[#9298A5]">
                Additional learning through NPTEL courses in programming
                and computing fundamentals.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
