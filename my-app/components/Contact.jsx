
"use client";

import { motion } from "framer-motion";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";

const contactItems = [
  {
    label: "Email",
    value: "srinivaschowdaryyalla007@gmail.com",
    action: "Send an email",
    href: "mailto:srinivaschowdaryyalla007@gmail.com",
    icon: Mail,
    cursor: "EMAIL",
  },
  {
    label: "Phone",
    value: "+91 6303957176",
    action: "Give me a call",
    href: "tel:+916303957176",
    icon: Phone,
    cursor: "CALL",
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

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#101114] px-6 py-28 md:px-12"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -right-40 top-10 h-96 w-96 rounded-full bg-[#8AB4F8]/[0.05] blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#8AB4F8]" />

            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#9298A5]">
              Get In Touch
            </p>

            <span className="ml-auto text-xs tracking-widest text-[#555B67]">
              06 / 06
            </span>
          </div>

          <h2 className="max-w-4xl text-4xl font-medium leading-tight tracking-tight text-[#F2F3F5] md:text-7xl">
            Let's create something
            <br />
            <span className="text-[#8AB4F8]">meaningful together.</span>
          </h2>

          <p className="mt-7 max-w-xl text-sm leading-7 text-[#9298A5] md:text-base">
            I'm open to professional opportunities and meaningful
            collaborations. Whether you have an opportunity or simply
            want to connect, I'd be happy to hear from you.
          </p>
        </motion.div>

        {/* Contact Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="mt-16 grid gap-5 md:grid-cols-2"
        >
          {contactItems.map((item) => {
            const Icon = item.icon;

            return (
              <motion.a
                key={item.label}
                href={item.href}
                data-cursor={item.cursor}
                variants={itemVariants}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="group relative overflow-hidden rounded-2xl border border-[#292D36] bg-[#191C23] p-7 transition-colors duration-300 hover:border-[#8AB4F8]/50 md:p-9"
              >
                {/* Hover glow */}
                <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#8AB4F8]/[0.06] blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="relative flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#8AB4F8]/20 bg-[#8AB4F8]/[0.08] text-[#8AB4F8] transition-all duration-300 group-hover:bg-[#8AB4F8] group-hover:text-[#101114]">
                    <Icon size={22} />
                  </div>

                  <ArrowUpRight
                    size={20}
                    className="text-[#626977] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#8AB4F8]"
                  />
                </div>

                <div className="relative mt-9">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#777F8D]">
                    {item.label}
                  </p>

                  <p className="mt-3 break-all text-base font-medium text-[#F2F3F5] md:text-lg">
                    {item.value}
                  </p>

                  <p className="mt-5 text-sm text-[#8AB4F8] transition-colors group-hover:text-[#B7D1FF]">
                    {item.action}
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#8AB4F8] transition-all duration-500 group-hover:w-full" />
              </motion.a>
            );
          })}
        </motion.div>

        {/* Location */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-5 flex flex-col gap-5 rounded-2xl border border-[#292D36] bg-[#15171D] p-7 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#8AB4F8]/20 bg-[#8AB4F8]/[0.08] text-[#8AB4F8]">
              <MapPin size={21} />
            </div>

            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#777F8D]">
                Based in
              </p>

              <p className="mt-2 text-sm font-medium text-[#F2F3F5]">
                Vijayawada, Andhra Pradesh, India
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs text-[#9298A5]">
            <span className="h-2 w-2 rounded-full bg-[#8AB4F8] shadow-[0_0_10px_rgba(138,180,248,0.7)]" />
            Open to professional opportunities
          </div>
        </motion.div>

        {/* Final CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-20 border-t border-[#292D36] pt-10"
        >
          <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <div>
              <div className="mb-4 flex items-center gap-2 text-[#8AB4F8]">
                <Sparkles size={16} />
                <span className="text-xs uppercase tracking-[0.2em]">
                  Have an opportunity?
                </span>
              </div>

              <h3 className="text-2xl font-medium text-[#F2F3F5] md:text-4xl">
                I'd love to hear from you.
              </h3>
            </div>

            <motion.a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=srinivaschowdaryyalla007@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="LET'S TALK"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex w-fit items-center gap-3 rounded-full bg-[#8AB4F8] px-7 py-4 text-sm font-semibold text-[#101114] transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(138,180,248,0.2)]"
            >
              <MessageCircle size={17} />
              Let's Talk
              <ArrowUpRight size={17} />
            </motion.a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
