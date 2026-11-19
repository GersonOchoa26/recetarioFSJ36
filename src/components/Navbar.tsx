"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense, useState } from "react";
import { useFavorites } from "./FavoritesProvider";

const LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/categorias", label: "Categorías" },
  { href: "/buscar", label: "Buscar" },
  { href: "/favoritos", label: "Favoritos" },
  { href: "/acerca", label: "Acerca" },
] as const;

export function Navbar({ appName }: { appName: string }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6" aria-label="Principal">
        <Link href="/" className="flex items-center gap-2" onClick={close}>
          <span aria-hidden="true" className="grid h-9 w-9 place-items-center rounded-full bg-terracotta font-display text-lg font-bold text-white">
            S
          </span>
          <span className="font-display text-xl font-semibold tracking-tight">{appName}</span>
        </Link>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-md md:hidden"
          aria-expanded={open}
          aria-controls="menu-principal"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>

        {/*
          usePathname() solo se conoce en tiempo de ejecución en rutas dinámicas.
          Con Cache Components hay que envolverlo en <Suspense>: mientras tanto
          se muestran los mismos enlaces sin resaltar el activo.
        */}
        <Suspense fallback={<NavLinks open={open} onNavigate={close} pathname={null} />}>
          <ActiveNavLinks open={open} onNavigate={close} />
        </Suspense>
      </nav>
    </header>
  );
}

function ActiveNavLinks(props: { open: boolean; onNavigate: () => void }) {
  const pathname = usePathname();
  return <NavLinks {...props} pathname={pathname} />;
}

function NavLinks({ open, onNavigate, pathname }: { open: boolean; onNavigate: () => void; pathname: string | null }) {
  const { favorites, ready } = useFavorites();
  const isActive = (href: string) =>
    pathname !== null && (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <ul
      id="menu-principal"
      className={`${
        open ? "flex" : "hidden"
      } absolute inset-x-0 top-full flex-col gap-1 border-b border-line bg-paper px-4 pb-4 md:static md:flex md:flex-row md:items-center md:gap-1 md:border-0 md:bg-transparent md:p-0`}
    >
      {LINKS.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            onClick={onNavigate}
            aria-current={isActive(link.href) ? "page" : undefined}
            className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
              isActive(link.href) ? "bg-ink text-paper" : "text-ink-soft hover:bg-paper-deep hover:text-ink"
            }`}
          >
            {link.label}
            {link.href === "/favoritos" && ready && favorites.length > 0 && (
              <span className="rounded-full bg-terracotta px-2 py-0.5 text-xs font-bold text-white">
                {favorites.length}
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
