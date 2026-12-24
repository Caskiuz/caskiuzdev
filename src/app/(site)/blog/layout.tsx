import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Caskiuz — desarrollo web, IA y automatización",
  description:
    "Artículos prácticos sobre desarrollo web, inteligencia artificial, automatización y cómo hacer crecer un negocio digital.",
  alternates: { canonical: "https://caskiuz.vercel.app/blog" },
  openGraph: {
    title: "Blog | Caskiuz",
    description:
      "Artículos prácticos sobre desarrollo web, IA, automatización y negocios digitales.",
    url: "https://caskiuz.vercel.app/blog",
    type: "website",
  },
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
