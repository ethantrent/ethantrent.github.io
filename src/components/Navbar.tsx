"use client";
import { containDialogFocus, dismissOnBackdrop } from "@/lib/dialog";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { Menu, X } from "lucide-react";

const nav = [
  ["/", "Home"],
  ["/about/", "About"],
  ["/work/", "Work"],
  ["/lab/", "Lab"],
  ["/notes/", "Notes"],
] as const;
export function Navbar() {
  const path = usePathname();
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const active = (href: string) => {
    if (href === "/") return path === "/";
    if (href === "/work/" && /^\/(experience|projects)(\/|$)/.test(path)) return true;
    if (href === "/notes/" && /^\/writing(\/|$)/.test(path)) return true;
    return path === href.slice(0, -1) || path.startsWith(href);
  };
  const close = () => dialog.current?.close();
  return (
    <header className="site-mast">
      <div className="shell mast-inner">
        <Link href="/" className="brand">
          <span aria-hidden="true" className="monogram">et</span> Ethan Trent
        </Link>
        <nav aria-label="Primary" className="mast-nav">
          {nav.map(([href, label]) => (
            <Link
              key={href}
              href={href}
              aria-current={active(href) ? "page" : undefined}

            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="mast-actions"><ThemeToggle />
        <button
          ref={trigger}
          onClick={() => dialog.current?.showModal()}
          aria-label="Open menu"
          aria-haspopup="dialog"
          aria-controls="mobile-nav"
          className="menu-trigger"
        >
          <Menu size={22} />
        </button></div>
      </div>
      <noscript>
        <style>{".mast-actions { display:none }"}</style>
        <nav aria-label="Mobile navigation" className="shell flex flex-wrap gap-x-5 py-2 md:hidden">
          {nav.map(([href, label]) => <Link key={href} href={href} className="text-link">{label}</Link>)}
        </nav>
      </noscript>
      <dialog
        id="mobile-nav"
        ref={dialog}
        onClose={(event) => {
          // Native close restores focus before this event. Do not steal it back
          // if the visitor has already moved to another control.
          const active = document.activeElement;
          if (active === document.body || event.currentTarget.contains(active)) {
            trigger.current?.focus();
          }
        }}
        onKeyDown={containDialogFocus}
        onClick={dismissOnBackdrop}
        className="editorial-dialog fixed inset-0 m-auto w-[calc(100%-2rem)] max-w-md p-7"
        aria-label="Navigation"
      >
        <div className="flex items-center justify-between">
          <span className="eyebrow">Explore</span>
          <button
            onClick={close}
            aria-label="Close menu"
            className="flex h-11 w-11 shrink-0 items-center justify-center"
          >
            <X size={22} />
          </button>
        </div>
        <nav className="mt-5 flex flex-col" aria-label="Mobile">
          {[...nav, ["/contact/", "Contact"] as const].map(([href, label]) => (
            <Link
              key={href}
              href={href}
              onClick={close}
              aria-current={active(href) ? "page" : undefined}
              className="font-display border-t border-hairline py-4 text-2xl"
            >
              {label}
            </Link>
          ))}
        </nav>
      </dialog>
    </header>
  );
}
