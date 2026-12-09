import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { connection } from "next/server";
import { getSettings } from "@/lib/settings";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  await connection();
  const s = await getSettings();
  return { title: { default: `${s.appName} – ${s.subtitle}`, template: `%s · ${s.appName}` }, description: s.tagline };
}

const safeColor = (c: string, fallback: string) => (/^#[0-9a-fA-F]{6}$/.test(c) ? c : fallback);

export default async function RootLayout({ children }: LayoutProps<"/">) {
  await connection(); // branding comes from the database, so never prerender
  const s = await getSettings();
  const style = `:root{--brand:${safeColor(s.primaryColor, "#1e3a8a")};--brand-2:${safeColor(s.secondaryColor, "#0ea5e9")}}`;
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: style }} />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
