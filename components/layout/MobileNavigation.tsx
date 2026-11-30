"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { headerCta, navItems } from "@/data/navigation";
import { normalisePath } from "@/lib/paths";

const FOCUSABLE =
  'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

/**
 * Mobile navigation drawer. Accessible by construction: aria-expanded /
 * aria-controls on the trigger, a modal dialog surface, focus moved to the
 * close button on open, Tab / Shift+Tab trapped inside the drawer, Escape to
 * close, backdrop click to close, page scroll locked while open, focus
 * restored to the trigger on close, and automatic close on route change.
 */
export function MobileNavigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname() ?? "/";

  const triggerRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const current = normalisePath(pathname);

  // Close automatically when the route changes (derived-state pattern:
  // state is adjusted during render rather than in an effect).
  const [lastPathname, setLastPathname] = useState(pathname);
  if (lastPathname !== pathname) {
    setLastPathname(pathname);
    if (open) setOpen(false);
  }

  const close = useCallback(() => {
    setOpen(false);
  }, []);

  const closeAndRestore = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  // Lock page scroll while the drawer is open.
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = previous;
    };
  }, [open]);

  // Move focus into the drawer when it opens.
  useEffect(() => {
    if (open) closeRef.current?.focus();
  }, [open]);

  // Escape to close + focus trap.
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeAndRestore();
        return;
      }
      if (event.key !== "Tab") return;

      const drawer = drawerRef.current;
      if (!drawer) return;
      const focusable = Array.from(
        drawer.querySelectorAll<HTMLElement>(FOCUSABLE),
      );
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      const inside = active instanceof Node && drawer.contains(active);

      if (event.shiftKey) {
        if (!inside || active === first) {
          event.preventDefault();
          last.focus();
        }
      } else if (!inside || active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, closeAndRestore]);

  // If focus leaves the open drawer (e.g. programmatic focus), pull it back —
  // unless it landed on the trigger button, which is a legitimate toggle.
  useEffect(() => {
    if (!open) return;
    const handleFocusIn = (event: FocusEvent) => {
      const drawer = drawerRef.current;
      const target = event.target;
      if (!drawer || !(target instanceof Node)) return;
      if (target === triggerRef.current) {
        setOpen(false);
        return;
      }
      if (!drawer.contains(target)) {
        closeRef.current?.focus();
      }
    };
    document.addEventListener("focusin", handleFocusIn);
    return () => document.removeEventListener("focusin", handleFocusIn);
  }, [open]);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-control)] text-[var(--color-ink)] transition-colors duration-150 hover:bg-[var(--color-ivory)] lg:hidden"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((value) => !value)}
      >
        <svg
          aria-hidden="true"
          focusable="false"
          viewBox="0 0 24 24"
          className="h-6 w-6"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {open ? (
        <div className="fixed inset-0 z-[70] lg:hidden">
          <button
            type="button"
            tabIndex={-1}
            aria-label="Close menu"
            className="absolute inset-0 bg-black/60"
            onClick={close}
          />
          <div
            ref={drawerRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
            className="absolute inset-y-0 right-0 flex w-[min(22rem,90vw)] flex-col overflow-y-auto bg-[var(--color-ink)] text-white shadow-2xl on-dark"
          >
            <div className="flex items-center justify-between gap-3 border-b border-[var(--color-line-dark)] px-5 py-4">
              <Image
                src="/images/brand/black-stone-logo-light.png"
                alt="Black Stone Trading Company"
                width={1198}
                height={938}
                className="h-14 w-auto"
              />
              <button
                ref={closeRef}
                type="button"
                aria-label="Close menu"
                className="inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-control)] text-white transition-colors duration-150 hover:bg-white/10"
                onClick={closeAndRestore}
              >
                <svg
                  aria-hidden="true"
                  focusable="false"
                  viewBox="0 0 24 24"
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 px-5 py-6">
              <ul className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const active = current === normalisePath(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={close}
                        className={`flex min-h-12 items-center border-l-[3px] pl-4 text-lg font-medium transition-colors duration-150 ${
                          active
                            ? "border-[var(--color-gold)] bg-white/5 text-white"
                            : "border-transparent text-[var(--color-muted-on-dark)] hover:border-[var(--color-line-dark)] hover:text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-[var(--color-line-dark)] px-5 py-6">
              <Link
                href={headerCta.href}
                onClick={close}
                className="inline-flex min-h-12 w-full items-center justify-center rounded-[var(--radius-control)] bg-[var(--color-gold)] px-6 text-[0.9375rem] font-semibold text-[var(--color-ink)] transition-colors duration-150 hover:bg-[var(--color-gold-hover)]"
              >
                {headerCta.label}
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
