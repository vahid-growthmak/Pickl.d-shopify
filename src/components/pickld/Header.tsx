"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { announcements, headerButton, nav, routes, site, whatsapp } from "@/content/pickld";
import { useCart } from "./cart";
import { Bag, SiteLink, User } from "./primitives";

/**
 * A1 announcement bar + A2 sticky header.
 *
 * Announcement: on desktop every live message sits on one line, dot
 * separated, as in the approved design. On phones it is one line that
 * rotates every 5 seconds and pauses on tap (doc A1).
 *
 * Header: logo, the six moment-led menu items, account icon, cart icon with
 * the item count (aria label Cart) and the Shop now button. No search icon.
 *
 * The header still publishes its measured height as --pk-header-h, because it
 * is fixed and every first block has to clear it.
 */
export function Header() {
  const pathname = usePathname();
  const { count, setOpen: setCartOpen } = useCart();
  const [open, setOpen] = useState(false);
  const headerRef = useRef<HTMLElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const menuRef = useRef<HTMLButtonElement | null>(null);

  const [msg, setMsg] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || announcements.length < 2) return;
    const t = window.setInterval(() => setMsg((m) => (m + 1) % announcements.length), 5000);
    return () => window.clearInterval(t);
  }, [paused]);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const publish = () => {
      const h = Math.round(el.getBoundingClientRect().height);
      if (h > 0) document.documentElement.style.setProperty("--pk-header-h", `${h}px`);
    };
    publish();
    const ro = new ResizeObserver(publish);
    ro.observe(el);
    window.addEventListener("orientationchange", publish);
    return () => {
      ro.disconnect();
      window.removeEventListener("orientationchange", publish);
    };
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- close the sheet on navigation
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const gutter = window.innerWidth - root.clientWidth;
    const prevOverflow = root.style.overflow;
    const prevPad = root.style.paddingRight;
    root.style.overflow = "hidden";
    if (gutter > 0) root.style.paddingRight = `${gutter}px`;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    drawerRef.current?.querySelector<HTMLElement>("a, button")?.focus();
    return () => {
      root.style.overflow = prevOverflow;
      root.style.paddingRight = prevPad;
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isCurrent = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className="pk-header" ref={headerRef} data-menu-open={open || undefined}>
      <div className="pk-announce" aria-label="Announcements">
        {/* Desktop: all live messages in one row. */}
        <ul className="pk-announce__row">
          {announcements.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        {/* Phone: one rotating line, paused on tap. */}
        <button
          type="button"
          className="pk-announce__rotor"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume announcements" : "Pause announcements"}
        >
          <span key={msg} className="pk-announce__msg" aria-live={paused ? "polite" : "off"}>
            {announcements[msg]}
          </span>
        </button>
      </div>

      <div className="pk-header__bar">
        <SiteLink href="/" className="pk-header__logo" aria-label={`${site.brand} home`}>
          <Image src={site.logo} alt={site.brand} width={130} height={48} priority />
        </SiteLink>

        <nav className="pk-header__nav" aria-label="Main">
          {nav.map((item) => (
            <SiteLink key={item.href} href={item.href} className="pk-navlink" aria-current={isCurrent(item.href)}>
              {item.label}
            </SiteLink>
          ))}
        </nav>

        <div className="pk-header__end">
          <SiteLink href={routes.account} className="pk-iconbtn pk-iconbtn--account" aria-label="Account">
            <User />
          </SiteLink>
          <button type="button" className="pk-iconbtn" aria-label={`Cart, ${count} items`} onClick={() => setCartOpen(true)}>
            <Bag />
            <span className="pk-iconbtn__count" aria-hidden="true">
              {count}
            </span>
          </button>
          <SiteLink href={headerButton.href} className="pk-btn pk-btn--primary pk-header__cta">
            {headerButton.label}
          </SiteLink>
          <button
            ref={menuRef}
            type="button"
            className="pk-header__menu"
            aria-expanded={open}
            aria-controls="pk-drawer"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      <div
        className="pk-drawer"
        id="pk-drawer"
        data-open={open}
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
      >
        <nav className="pk-drawer__nav" aria-label="Main, mobile">
          {nav.map((item) => (
            <SiteLink
              key={item.href}
              href={item.href}
              className="pk-drawer__link"
              aria-current={isCurrent(item.href)}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </SiteLink>
          ))}
          <SiteLink href={routes.account} className="pk-drawer__link" onClick={() => setOpen(false)}>
            Account
          </SiteLink>
        </nav>

        <div className="pk-drawer__foot">
          <SiteLink href={headerButton.href} className="pk-btn pk-btn--primary pk-btn--block" onClick={() => setOpen(false)}>
            {headerButton.label}
          </SiteLink>
          <a className="pk-drawer__contact" href={whatsapp.href} target="_blank" rel="noreferrer noopener">
            {whatsapp.label}
          </a>
          <a className="pk-drawer__contact" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </div>
      </div>

      <button
        type="button"
        className="pk-drawer__scrim"
        data-open={open}
        tabIndex={-1}
        aria-hidden="true"
        onClick={() => setOpen(false)}
      />
    </header>
  );
}
