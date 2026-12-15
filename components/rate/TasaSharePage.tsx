import Image from "next/image"
import type { Metadata } from "next"
import { getTranslations } from "next-intl/server"
import { ArrowRight, MessageCircle } from "lucide-react"
import { getWhatsAppUrl, siteConfig } from "@/lib/config"
import { getTasa } from "@/lib/tasa"
import { tasaSharePath } from "@/lib/rate"
import type { Locale } from "@/lib/locations"

const abs = (path: string) => `${siteConfig.siteUrl}${path}`

// Página para compartir con el público. Va con noindex para no competir con
// la página completa de tasa (/tasa-de-compra) en buscadores.
export async function buildTasaShareMetadata(locale: Locale): Promise<Metadata> {
  const t = await getTranslations({ locale, namespace: "tasaShare" })
  return {
    title: t("metaTitle"),
    description: t("metaDesc"),
    robots: { index: false, follow: true },
    alternates: { canonical: abs(tasaSharePath(locale)) },
    openGraph: {
      title: t("metaTitle"),
      description: t("metaDesc"),
      url: abs(tasaSharePath(locale)),
      locale: locale === "en" ? "en_US" : "es_CO",
    },
  }
}

export default async function TasaSharePage({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: "tasaShare" })
  const compliance = await getTranslations({ locale, namespace: "compliance" })
  const tasa = await getTasa()
  const wa = getWhatsAppUrl(undefined, locale)

  const reads = [
    { t: t("r1t"), d: t("r1d") },
    { t: t("r2t"), d: t("r2d") },
    { t: t("r3t"), d: t("r3d") },
  ]
  const steps = [
    { t: t("h1t"), d: t("h1d") },
    { t: t("h2t"), d: t("h2d") },
    { t: t("h3t"), d: t("h3d") },
  ]

  return (
    <main id="main-content" className="bg-white px-4 sm:px-6 py-14 sm:py-20">
      <div className="mx-auto max-w-xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-accent">{t("eyebrow")}</p>
        <h1 className="mt-3 text-2xl sm:text-3xl font-bold text-text-title tracking-tight">{t("h1")}</h1>

        <div className="mt-10 border-y border-gray-100 py-10">
          {tasa ? (
            <>
              <div className="flex items-center gap-4">
                <span className="flex flex-shrink-0 -space-x-3">
                  <Image src="/usdt.svg" alt="USDT" width={48} height={48} className="relative z-10 h-11 w-11 rounded-full ring-4 ring-white" />
                  <Image src="/usdc.svg" alt="USDC" width={48} height={48} className="h-11 w-11 rounded-full ring-4 ring-white" />
                </span>
                <p className="text-5xl sm:text-6xl font-bold text-brand-primary tabular-nums leading-none">
                  ${tasa.tasaFinal.toLocaleString(locale === "en" ? "en-US" : "es-CO")}
                  <span className="ml-2 text-lg font-semibold text-text-body">COP</span>
                </p>
              </div>
              <p className="mt-4 text-text-title font-medium">{t("per")}</p>
              <p className="mt-1 text-sm text-text-body">{t("updated")}</p>
            </>
          ) : (
            <p className="text-text-body leading-relaxed">{t("unavailable")}</p>
          )}
        </div>

        <h2 className="mt-12 text-lg font-bold text-text-title">{t("readTitle")}</h2>
        <dl className="mt-4 divide-y divide-gray-100">
          {reads.map((r) => (
            <div key={r.t} className="py-4">
              <dt className="font-semibold text-text-title">{r.t}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-text-body">{r.d}</dd>
            </div>
          ))}
        </dl>

        <h2 className="mt-12 text-lg font-bold text-text-title">{t("howTitle")}</h2>
        <ol className="mt-4 space-y-4">
          {steps.map((s, i) => (
            <li key={s.t} className="flex gap-4">
              <span className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-brand-light text-sm font-bold text-brand-primary">
                {i + 1}
              </span>
              <p className="text-sm leading-relaxed text-text-body">
                <span className="font-semibold text-text-title">{s.t}.</span> {s.d}
              </p>
            </li>
          ))}
        </ol>

        <div className="mt-12 flex flex-col sm:flex-row gap-3">
          <a
            href={wa}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-whatsapp px-6 py-3.5 font-bold text-white transition-all hover:bg-whatsapp-hover active:scale-[0.98] whitespace-nowrap"
          >
            <MessageCircle size={18} aria-hidden="true" />
            {t("ctaWa")}
          </a>
          <a
            href={siteConfig.zabioUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-brand-accent/30 px-6 py-3.5 font-bold text-brand-primary transition-all hover:bg-brand-light active:scale-[0.98] whitespace-nowrap"
          >
            {t("ctaStart")}
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </div>

        <p className="mt-10 text-xs font-medium text-text-body">{t("foot")}</p>
        <p className="mt-2 text-xs leading-relaxed text-text-body">{compliance("disclaimer")}</p>
      </div>
    </main>
  )
}
