
"use client";

import { motion } from "framer-motion";
import { ArrowUp, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#292D36] bg-[#101114] px-6 py-10 md:px-12">

      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-center">

          {/* Branding */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <a
              href="#home"
              data-cursor="HOME"
              className="inline-flex items-center gap-2 text-xl font-semibold tracking-tight text-[#F2F3F5] transition-colors hover:text-[#8AB4F8]"
            >
              SY<span className="text-[#8AB4F8]">.</span>
            </a>

            <p className="mt-2 text-sm text-[#777F8D]">
              Building relationships. Improving operations.
            </p>
          </motion.div>

          {/* Back to Top */}
          <motion.a
            href="#home"
            data-cursor="BACK TO TOP"
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.95 }}
            className="group inline-flex w-fit items-center gap-3 rounded-full border border-[#292D36] bg-[#191C23] px-5 py-3 text-sm text-[#F2F3F5] transition-all duration-300 hover:border-[#8AB4F8]/50 hover:text-[#8AB4F8]"
          >
            Back to top

            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#8AB4F8]/10 text-[#8AB4F8] transition-transform duration-300 group-hover:-translate-y-1">
              <ArrowUp size={15} />
            </span>
          </motion.a>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-[#292D36] pt-6 sm:flex-row sm:items-center">

          <p className="text-xs text-[#777F8D]">
            © 2026 Srinivas Yalla. All rights reserved.
          </p>

          <p className="flex items-center gap-2 text-xs text-[#777F8D]">
            Designed with purpose
            <span className="text-[#8AB4F8]">✦</span>
            Built with passion
          </p>
        </div>

      </div>
    </footer>
  );
}
