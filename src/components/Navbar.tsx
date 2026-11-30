"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { MenuIcon, CloseIcon } from "@/components/Icons";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/oriki", label: "Oriki" },
  { href: "/family", label: "Family Tree" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Lock body scroll when mobile menu is active
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="header-nav-container">
      <nav className="site-nav">
        {/* Brand Logo */}
        <Link href="/" onClick={closeMenu} className="logo-wrapper">
          <div className="logo-ring">
            <Image
              src="/assets/images/abioye logo.jpg"
              alt="Pa Sanni Abioye Dynasty Crest"
              width={54}
              height={54}
              priority
            />
          </div>
          <div className="logo-text-block">
            <span className="logo-title">ABIOYE</span>
            <span className="logo-subtitle">SANNI DYNASTY</span>
          </div>
        </Link>

        {/* Mobile Hamburger Toggle Button */}
        <button
          className={`menu-toggle-btn ${menuOpen ? "open" : ""}`}
          onClick={toggleMenu}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>

        {/* Navigation Links Menu */}
        <ul id="menuItems" className={menuOpen ? "active" : ""}>
          {navLinks.map((link, idx) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(link.href + "/");

            return (
              <li
                key={link.href}
                style={{ "--nav-index": idx } as React.CSSProperties}
              >
                <Link
                  href={link.href}
                  className={isActive ? "active" : ""}
                  onClick={closeMenu}
                >
                  <span className="nav-link-text">{link.label}</span>
                  {isActive && <span className="nav-active-dot" />}
                </Link>
              </li>
            );
          })}

          {/* Mobile Footer Drawer Info */}
          <li className="mobile-drawer-footer">
            <div className="mobile-heritage-tag">
              <span>OMO ALAAYE &bull; ABEOKUTA</span>
            </div>
            <div className="mobile-drawer-contact">
              <a href="tel:+2348066664643">+234 806 666 4643</a>
              <span>&bull;</span>
              <a href="mailto:pasanniabioye@gmail.com">Email Us</a>
            </div>
          </li>
        </ul>
      </nav>

      {/* Dimmed Backdrop Overlay on Mobile */}
      {menuOpen && (
        <div
          className="nav-backdrop-overlay"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
    </header>
  );
}
