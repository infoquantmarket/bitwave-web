import { redirect } from "next/navigation"
import type { Metadata } from "next"
import { tasaSharePath } from "@/lib/rate"
import TasaSharePage, { buildTasaShareMetadata } from "@/components/rate/TasaSharePage"

// Ruta en español: /tasa. En inglés la ruta es /en/rate.
export function generateStaticParams() {
  return [{ locale: "es" }]
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  if (locale !== "es") return {}
  return buildTasaShareMetadata("es")
}

export default async function TasaEsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (locale !== "es") redirect(tasaSharePath("en"))
  return <TasaSharePage locale="es" />
}
