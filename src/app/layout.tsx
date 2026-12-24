import type { Metadata } from "next";
import Script from "next/script";
import { Geist, Geist_Mono } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { ThemeProvider } from "@/components/theme-provider";
import { JsonLd } from "@/components/seo/json-ld";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const BASE_URL = "https://caskiuz.vercel.app";

export const metadata: Metadata = {
  title: "Caskiuz | Desarrollo web, apps y automatización con IA",
  description:
    "Diseño y desarrollo páginas web, tiendas online y automatizaciones con IA para negocios en Latinoamérica. Precios claros desde $149 USD. Escríbeme y te digo cuánto cuesta tu proyecto.",
  keywords: [
    "Caskiuz",
    "diseño web",
    "páginas web para negocios",
    "tiendas online",
    "automatización con IA",
    "chatbot WhatsApp",
    "desarrollo web Venezuela",
    "freelance",
    "desarrollo web",
    "desarrollador web",
    "programador",
    "full-stack developer",
  ],
  authors: [{ name: "Caskiuz" }],
  creator: "Caskiuz",
  icons: {
    icon: "/favicon.svg",
    apple: "/favicon.svg",
  },
  alternates: {
    canonical: BASE_URL,
  },
  // Verificación de Google Search Console: pegar el código en la env var
  // NEXT_PUBLIC_GSC_CODE (sin ella la web funciona igual).
  ...(process.env.NEXT_PUBLIC_GSC_CODE
    ? { verification: { google: process.env.NEXT_PUBLIC_GSC_CODE } }
    : {}),
  openGraph: {
    type: "website",
    locale: "es_ES",
    siteName: "Caskiuz",
    title: "Caskiuz | Desarrollo web, apps y automatización con IA",
    description:
      "Páginas web, tiendas online y automatizaciones con IA para que tu negocio venda más. Precios claros desde $149 USD.",
    url: BASE_URL,
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "Caskiuz — webs, tiendas y automatización con IA",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Caskiuz | Desarrollo web, apps y automatización con IA",
    description:
      "Páginas web, tiendas online y automatizaciones con IA para que tu negocio venda más. Precios claros desde $149 USD.",
    images: ["/api/og"],
  },
  metadataBase: new URL(BASE_URL),
};

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "";
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || "";

/**
 * Layout raíz: solo provee el documento HTML, fuentes y tema.
 * El chrome del sitio público (header/footer) vive en (site)/layout.tsx
 * y el panel de afiliados/admin define su propio layout, de modo que
 * no se solapan el navbar público con los paneles internos.
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="manifest" href="/manifest.json" />
        <meta name="theme-color" content="#6c5ce7" />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebSite",
                name: "Caskiuz",
                url: BASE_URL,
                description:
                  "Páginas web, tiendas online y automatizaciones con IA para negocios en Latinoamérica.",
                inLanguage: "es",
              },
              {
                "@type": "Person",
                name: "Caskiuz",
                url: BASE_URL,
                jobTitle: "Full-Stack Developer & Software Architect",
                knowsAbout: [
                  "React",
                  "Next.js",
                  "Node.js",
                  "MySQL",
                  "TypeScript",
                  "TailwindCSS",
                ],
              },
            ],
          }}
        />
      </head>
      <body className="min-h-full">
        {/* Monitoreo (solo se activan con sus env vars — costo $0) */}
        {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
        {META_PIXEL_ID && (
          <Script id="meta-pixel" strategy="afterInteractive">
            {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');fbq('track', 'PageView');`}
          </Script>
        )}
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
