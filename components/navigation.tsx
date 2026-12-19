"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import Link from "next/link"

const navLinks = [
  { label: "Human Impact Project", href: "https://hiproject.org", external: true },
  { label: "Our Work", href: "/#work" },
  { label: "Our Team", href: "/#team" },
  { label: "Contact", href: "/#contact" },
  { label: "Donate", href: "https://secure.givelively.org/donate/human-security-initiative", external: true, highlight: true },
]

export function Navigation() {
  const [mobileOpen, setMobileOpen] = useState(false)

  // Plain text links and one solid button, as on hiproject.org since
  // Dec 11 2026.
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-white/10">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-1.5">
        <Link href="/" className="flex items-center">
          <img
            src="/images/logo-dark-header-3.png"
            alt="HUMSI - Human Security Initiative"
            className="h-[60px] w-auto"
            loading="eager"
          />
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              {link.external ? (
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={
                    link.highlight
                      ? "rounded-sm bg-purple-800 px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-purple-700"
                      : "text-sm font-medium text-neutral-300 underline decoration-transparent underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
                  }
                >
                  {link.label}
                </a>
              ) : (
                <Link
                  href={link.href}
                  className="text-sm font-medium text-neutral-300 underline decoration-transparent underline-offset-4 transition-colors hover:text-white hover:decoration-white/60"
                >
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden rounded-sm border border-white/40 p-1.5 text-neutral-100 transition-colors hover:bg-white/10"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-black">
          <ul className="flex flex-col px-6 py-2">
            {navLinks.map((link) => (
              <li key={link.href}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={
                      link.highlight
                        ? "mt-3 mb-2 block rounded-sm bg-purple-800 px-3 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-purple-700"
                        : "block border-b border-white/10 py-3 text-[15px] font-medium text-neutral-200 transition-colors hover:text-white"
                    }
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    className="block border-b border-white/10 py-3 text-[15px] font-medium text-neutral-200 transition-colors hover:text-white"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  )
}
