import type { Metadata } from "next";
import { officeMeeting } from "@/assets/images";
import Link from "next/link";
import { ArrowUpRight, Car, Check, FileCheck2, HeartPulse, ShieldCheck } from "lucide-react";
import { portfolio } from "@/content/site";
import { PageHero } from "@/components/sections/PageHero";
import { Eyebrow, Title } from "@/components/sections/Blocks";
import { Reveal, RevealGroup, RevealItem } from "@/components/core/Reveal";

export const metadata: Metadata = {
  title: "Portafolio de servicios",
  description: "Aporte contractual, crédito de libre inversión y seguros con Consorcio en Seguros Ltda.",
  alternates: { canonical: "/servicios" },
};

const insuranceIcons = [Car, HeartPulse, FileCheck2];

export default function ServicesPage() {
  return (
    <>
      <PageHero image={officeMeeting} label="Portafolio de servicios" lines={["Diseñado para ti", { text: "y tu familia.", className: "text-brand" }]} intro={portfolio.intro} />

      <section id="aportes" className="mx-auto max-w-[1320px] scroll-mt-28 px-6 py-28 md:px-10 md:py-36">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>Aportes</Eyebrow>
            <Title lines={[portfolio.contribution.title]} />
            <Reveal><p className="mt-6 text-lg leading-relaxed text-graphite">{portfolio.contribution.text}</p></Reveal>
          </div>
          <RevealGroup className="grid gap-3">
            {portfolio.contribution.benefits.map((b) => (
              <RevealItem key={b} className="flex items-start gap-4 rounded-3xl border border-line bg-white p-5 md:p-6">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-leaf/15 text-leaf"><Check className="h-5 w-5" /></span>
                <span className="pt-2 font-semibold text-ink">{b}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </section>

      <section id="creditos" className="theme-dark scroll-mt-28 bg-ink">
        <div className="mx-auto max-w-[1320px] px-6 py-28 md:px-10 md:py-36">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <Eyebrow className="text-brand-soft">Crédito</Eyebrow>
              <Title className="text-snow" lines={["Crédito de", { text: "libre inversión.", className: "text-brand-soft" }]} />
              <Reveal>
                <p className="mt-6 max-w-xl text-lg leading-relaxed text-silver">{portfolio.credit.text}</p>
                <Link href="/simulador" className="group mt-10 inline-flex items-center gap-2 rounded-full bg-brand px-7 py-4 font-bold text-white">
                  Simular mi crédito <ArrowUpRight className="h-5 w-5 transition-transform group-hover:rotate-45" />
                </Link>
              </Reveal>
            </div>
            <Reveal delay={0.1}>
              <dl className="grid gap-4 sm:grid-cols-2">
                {[
                  { label: "Monto", value: portfolio.credit.amount },
                  { label: "Plazo", value: portfolio.credit.term },
                ].map((item) => (
                  <div key={item.label} className="rounded-[32px] border border-white/10 bg-white/5 p-8">
                    <dt className="text-xs font-bold uppercase tracking-wider text-silver">{item.label}</dt>
                    <dd className="mt-6 font-display text-3xl font-black tracking-[-0.03em] text-snow md:text-4xl">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 py-28 md:px-10 md:py-36">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col justify-between gap-10">
            <Title lines={["Requisitos y", { text: "documentos.", className: "text-brand" }]} />
            <RevealGroup className="space-y-3">
              {portfolio.creditRequirements.map((r, i) => (
                <RevealItem key={r} className="flex items-start gap-5 rounded-3xl bg-paper p-5 md:p-7">
                  <span className="font-display text-3xl font-black leading-none tracking-tight text-brand">0{i + 1}</span>
                  <span className="text-ink md:text-lg md:leading-snug">{r}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
          <Reveal className="overflow-hidden rounded-[28px] border border-line bg-white">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-paper text-xs text-smoke sm:text-sm sm:uppercase sm:tracking-wider">
                  <th className="px-4 py-4 font-bold sm:px-6">Documento</th>
                  <th className="px-2 py-4 text-center font-bold sm:px-6">Solicitante</th>
                  <th className="px-2 py-4 text-center font-bold sm:px-6">Codeudor(es)</th>
                </tr>
              </thead>
              <tbody>
                {portfolio.creditDocs.map((d) => (
                  <tr key={d.doc} className="border-t border-line">
                    <td className="px-4 py-4 text-sm font-semibold text-ink sm:px-6 sm:text-base">{d.doc}</td>
                    <td className="px-2 py-4 text-center sm:px-6">{d.applicant ? <Check className="mx-auto h-5 w-5 text-leaf" aria-label="Sí" /> : <span className="text-smoke">—</span>}</td>
                    <td className="px-2 py-4 text-center sm:px-6">{d.cosigner ? <Check className="mx-auto h-5 w-5 text-leaf" aria-label="Sí" /> : <span className="text-smoke">—</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-[1320px] px-6 pb-28 md:px-10 md:pb-36">
        <Reveal>
          <div className="grid gap-10 rounded-[40px] bg-brand p-8 text-white md:p-14 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <p className="flex items-center gap-3 font-bold uppercase tracking-[0.16em]">
                <ShieldCheck className="h-7 w-7 shrink-0" /> Consorcio en Seguros
              </p>
              <h2 className="mt-6 font-display text-4xl font-black leading-[0.98] tracking-[-0.03em] md:text-6xl">Protege lo que más quieres.</h2>
            </div>
            <ul className="grid gap-3 sm:grid-cols-3">
              {portfolio.insurance.map((s, i) => {
                const Icon = insuranceIcons[i % insuranceIcons.length];
                return (
                  <li key={s} className="flex items-center gap-4 rounded-3xl bg-white p-5 font-display text-lg font-black leading-tight tracking-[-0.02em] text-ink sm:min-h-[190px] sm:flex-col sm:items-start sm:justify-between sm:text-xl">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-blush text-brand-deep"><Icon className="h-6 w-6" /></span>
                    {s}
                  </li>
                );
              })}
            </ul>
          </div>
        </Reveal>
      </section>
    </>
  );
}
