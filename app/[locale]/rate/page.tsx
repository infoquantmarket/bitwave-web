import { redirect } from "next/navigation"
import type { Metadata } from "next"
import { tasaSharePath } from "@/lib/rate"
import TasaSharePage, { buildTasaShareMetadata } from "@/components/rate/TasaSharePage"

// Ruta en inglés: /en/rate. En español la ruta es /tasa.
export function generateStaticParams() {
  return [{ locale: "en" }]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (locale !== "en") return {}
  return buildTasaShareMetadata("en")
}

export default async function RateSharePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (locale !== "en") redirect(tasaSharePath("es"))
  return <TasaSharePage locale="en" />
}
