"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import { Menu, X, Sun, Moon, MessageCircle } from "lucide-react";
import Link from "next/link";
import { BrandLogo } from "@/components/ui/brand-logo";
import { useReferralCode, appendReferralCode } from "@/lib/referral-cookie";
import { cn } from "@/lib/utils";

const emptySubscribe = () => () => {};

const navLinks = [
  { href: "/#home", label: "Inicio" },
  { href: "/#services", label: "Servicios" },
  { href: "/#projects", label: "Proyectos" },
  { href: "/#about", label: "Sobre mí" },
  { href: "/blog", label: "Blog" },
  { href: "/recursos", label: "Recursos" },
  { href: "/#contact", label: "Contacto" },
];

export function Header({
  sessionSlot,
  whatsapp = "584262931869",
  whatsappMessage = "Hola, vengo de tu web. Quiero conversar sobre un proyecto.",
}: {
  sessionSlot?: React.ReactNode;
  whatsapp?: string;
  whatsappMessage?: string;
}) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const referralCode = useReferralCode();
  // Evita el parpadeo de hidratación del toggle de tema sin setState en efecto
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);
  const waHref = `https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    appendReferralCode(whatsappMessage, referralCode)
  )}`;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-glass border-b border-glass-border shadow-lg shadow-primary/5"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/#home"
            className="flex items-center gap-2.5 group shrink-0"
          >
            <BrandLogo size={34} />
            {/* El texto se oculta en móviles muy pequeños para que las
                píldoras de sesión y los botones quepan en la barra */}
            <span className="font-bold text-lg tracking-tight hidden sm:inline">
              <span className="gradient-text">Caskiuz</span>
            </span>
          </Link>

          {/* Desktop nav (desde xl para evitar solapes con el CTA en tablets). */}
          <div className="hidden xl:flex items-center gap-0">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-2 py-2 text-[13px] font-medium text-muted-foreground hover:text-foreground rounded-lg hover:bg-surface-hover transition-all duration-200 whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop actions */}
          <div className="hidden xl:flex items-center gap-3 shrink-0">
            {sessionSlot}
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-lg hover:bg-surface-hover transition-colors"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="w-5 h-5 text-muted-foreground" />
                ) : (
                  <Moon className="w-5 h-5 text-muted-foreground" />
                )}
              </button>
            )}
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cta="header-whatsapp"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-[#25D366] hover:bg-[#22c55e] rounded-full transition-all duration-200 shadow-lg shadow-[#25D366]/25 hover:shadow-[#25D366]/40 whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex xl:hidden items-center gap-2">
            {sessionSlot}
            {mounted && (
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 rounded-lg hover:bg-surface-hover transition-colors"
                aria-label="Toggle theme"
              >
                {theme === "dark" ? (
                  <Sun className="w-5 h-5" />
                ) : (
                  <Moon className="w-5 h-5" />
                )}
              </button>
            )}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="p-2 rounded-lg hover:bg-surface-hover transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden border-t border-border bg-glass backdrop-blur-xl"
          >
            <div className="px-4 py-4 space-y-1">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="block px-3 py-3 text-muted-foreground hover:text-foreground rounded-lg hover:bg-surface-hover transition-all"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cta="mobile-menu-whatsapp"
                onClick={() => setIsMobileOpen(false)}
                className="flex items-center justify-center gap-2 mt-3 px-4 py-3 text-center text-sm font-medium text-white bg-[#25D366] hover:bg-[#22c55e] rounded-full transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                Cuéntame tu proyecto por WhatsApp
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
