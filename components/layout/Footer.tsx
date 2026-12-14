import Image from "next/image"
import Link from "next/link"
import { getTranslations } from "next-intl/server"
import { siteConfig } from "@/lib/config"
import { locations, locationPath } from "@/lib/locations"
import { ratePath } from "@/lib/rate"
import { walletPath } from "@/lib/wallet"
import { MapPin } from "lucide-react"

export default async function Footer({ locale }: { locale: string }) {
  const t = await getTranslations("footer")
  const nav = await getTranslations("nav")
  const year = new Date().getFullYear()
  const prefix = locale === "en" ? "/en" : ""

  return (
    <footer className="bg-brand-primary text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-start">
        <div className="md:col-span-1 flex flex-col items-start">
          <Image
            src="/logo_bl.png"
            alt="BitWave"
            width={112}
            height={112}
            className="w-28 h-28 object-contain"
          />
          <p className="text-xs text-white/70 leading-relaxed mt-2">{t("tagline")}</p>
          <div className="mt-2 text-xs text-white/70">
            <p>{siteConfig.companyName}</p>
            <p>NIT: {siteConfig.nit}</p>
          </div>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-3">{t("links")}</h3>
          <ul className="text-xs text-white/80">
            {[
              { label: nav("howItWorks"), href: `${prefix}/#como-funciona` },
              { label: nav("rate"), href: ratePath(locale) },
              { label: nav("wallet"), href: walletPath(locale) },
              { label: nav("locations"), href: `${prefix}/#ubicaciones` },
              { label: nav("blog"), href: `${locale === "en" ? "/en" : ""}/blog` },
              { label: nav("faq"), href: `${prefix}/#faq` },
              { label: nav("contact"), href: `${prefix}/#contacto` },
            ].map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-flex min-h-8 min-w-8 items-center hover:text-white transition-colors">{l.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-white/60 mb-3">{t("locationsTitle")}</h3>
          <ul className="space-y-2 text-xs text-white/80">
            {locations.map((loc) => (
              <li key={loc.id} className="flex gap-1.5">
                <MapPin size={12} className="mt-0.5 flex-shrink-0 text-brand-accent" />
                <span>
                  <Link href={locationPath(loc.id, locale)} className="flex w-fit min-h-8 items-center font-medium text-white hover:underline">{loc.name}</Link>
                  {loc.address}, {loc.city}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs text-white/70 leading-relaxed">{t("disclaimer")}</p>
        </div>
      </div>

      <div className="border-t border-white/10 py-3 text-center text-xs text-white/70">
        © {year} {siteConfig.companyName} · {t("rights")}
      </div>
    </footer>
  )
}
