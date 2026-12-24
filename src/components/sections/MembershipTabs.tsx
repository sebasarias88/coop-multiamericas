"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check } from "lucide-react";
import { membership } from "@/content/site";
import { cn } from "@/lib/cn";

const tabs = [
  { key: "natural", label: "Personas naturales" },
  { key: "legal", label: "Personas jurídicas" },
  { key: "rights", label: "Derechos" },
  { key: "duties", label: "Deberes" },
] as const;

/** Membership requirements, rights and duties in animated tabs. */
export function MembershipTabs() {
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("natural");
  const items = membership[tab];

  return (
    <div>
      <div className="grid grid-cols-2 gap-1 rounded-[28px] bg-paper p-1.5 sm:flex sm:gap-2 sm:overflow-x-auto sm:rounded-none sm:bg-transparent sm:p-0 sm:pb-2" role="tablist" aria-label="Información para asociarse">
        {tabs.map((t) => (
          <button
            key={t.key}
            type="button"
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={cn("relative shrink-0 rounded-full px-2 py-3 text-sm font-bold sm:px-5 sm:text-base transition-colors", tab === t.key ? "text-white" : "text-graphite sm:bg-white hover:text-ink")}
          >
            {tab === t.key && <motion.span layoutId="member-tab" className="absolute inset-0 rounded-full bg-ink" />}
            <span className="relative">{t.label}</span>
          </button>
        ))}
      </div>
      <AnimatePresence mode="wait">
        <motion.ol
          key={tab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.35 }}
          className="mt-8 grid gap-3 md:grid-cols-2"
        >
          {items.map((it, i) => (
            <motion.li
              key={it}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="flex items-start gap-4 rounded-3xl border border-line bg-white p-5 md:p-6 md:last:odd:col-span-2"
            >
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-leaf/15 text-leaf"><Check className="h-4 w-4" /></span>
              <span className="pt-1.5 text-ink">{it}</span>
            </motion.li>
          ))}
        </motion.ol>
      </AnimatePresence>
      {tab === "rights" && <p className="mt-6 text-sm text-smoke">{membership.rightsNote}</p>}
    </div>
  );
}
