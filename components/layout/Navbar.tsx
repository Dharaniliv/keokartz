
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  ChevronDown,
  Menu,
  X,
} from "lucide-react";

const WHATSAPP_NUMBER = "916374410059";

const WHATSAPP_MESSAGE =
  "Hello Keo Kartz! I would like to enquire about your industrial machinery. Please share more details.";

const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  WHATSAPP_MESSAGE
)}`;

const machineryLinks = [
  {
    label: "Injection Moulding",
    href: "/",
    number: "01",
  },
  {
    label: "Blow Moulding",
    href: "/",
    number: "02",
  },
  {
    label: "PET Moulding",
    href: "/",
    number: "03",
  },
  {
    label: "Auxiliary Equipment",
    href: "/",
    number: "04",
  },
  {
    label: "Genuine Parts",
    href: "/",
    number: "05",
  },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMachineryOpen, setIsMachineryOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileMachineryOpen, setIsMobileMachineryOpen] =
    useState(false);

  const machineryRef = useRef<HTMLDivElement>(null);

  const isMachineryActive = pathname.startsWith("/machinery");

  const isLinkActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  // Close menus after navigation
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMobileMachineryOpen(false);
    setIsMachineryOpen(false);
  }, [pathname]);

  // Scroll, outside click and escape handlers
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (
        machineryRef.current &&
        !machineryRef.current.contains(event.target as Node)
      ) {
        setIsMachineryOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMachineryOpen(false);
        setIsMobileMenuOpen(false);
        setIsMobileMachineryOpen(false);
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    setIsMobileMachineryOpen(false);
  };

  const navLinkClass = (active: boolean) =>
    `relative flex h-full items-center border-0 bg-transparent p-0 font-body text-[14px] font-medium leading-5 opacity-100 transition-colors duration-200 ${
      active
        ? "text-[#FF7A00]"
        : "text-[#64748B] hover:text-[#FF7A00]"
    }`;

  const underlineClass = (active: boolean) =>
    `after:absolute after:bottom-[22px] after:left-0 after:h-[2px] after:w-full after:origin-left after:bg-[#FF7A00] after:transition-transform after:duration-200 ${
      active ? "after:scale-x-100" : "after:scale-x-0"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white transition-all duration-300 ${
        isScrolled
          ? "border-b border-[#E5E7EB] shadow-[0_4px_20px_rgba(11,37,69,0.05)]"
          : "border-b border-transparent"
      }`}
    >
      <div className="container-custom">

        {/* MAIN NAVBAR */}
        <div className="grid h-[72px] grid-cols-2 items-center lg:h-[76px] lg:grid-cols-[1fr_auto_1fr]">

          {/* LOGO */}
          <Link
            href="/"
            aria-label="Keo Kartz home"
            onClick={closeMobileMenu}
            className="flex w-fit items-center"
          >
            <span className="font-logo text-[26px] font-extrabold leading-[34px] tracking-[-0.01em] lg:text-[28px] lg:leading-[36px]">
              <span className="text-[#0B2545]">Keo</span>{" "}
              <span className="text-[#FF7A00]">Kartz</span>
            </span>
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav
            aria-label="Main navigation"
            className="hidden h-full items-center gap-9 lg:flex xl:gap-10"
          >
            {navLinks.slice(0, 2).map((item) => {
              const active = isLinkActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`${navLinkClass(active)} ${underlineClass(
                    active
                  )} hover:after:scale-x-100`}
                >
                  {item.label}
                </Link>
              );
            })}

            {/* MACHINERY DROPDOWN */}
            <div
              ref={machineryRef}
              className="relative flex h-full items-center"
              onMouseEnter={() => setIsMachineryOpen(true)}
              onMouseLeave={() => setIsMachineryOpen(false)}
            >
              <button
                type="button"
                onClick={() =>
                  setIsMachineryOpen((previous) => !previous)
                }
                aria-expanded={isMachineryOpen}
                aria-haspopup="true"
                aria-label="Open machinery categories"
                className={`${navLinkClass(
                  isMachineryActive
                )} gap-1.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A00]`}
              >
                Machinery

                <ChevronDown
                  size={15}
                  strokeWidth={1.8}
                  className={`shrink-0 transition-transform duration-300 ${
                    isMachineryOpen ? "rotate-180" : ""
                  }`}
                />

                <span
                  className={`absolute bottom-[22px] left-0 h-[2px] w-full origin-left bg-[#FF7A00] transition-transform duration-200 ${
                    isMachineryActive || isMachineryOpen
                      ? "scale-x-100"
                      : "scale-x-0"
                  }`}
                />
              </button>

              {/* PREMIUM LIGHT MACHINERY DROPDOWN */}
              <div
                className={`absolute left-1/2 top-full w-[320px] -translate-x-1/2 pt-3 transition-all duration-300 ease-out ${
                  isMachineryOpen
                    ? "visible translate-y-0 opacity-100"
                    : "invisible translate-y-2 opacity-0"
                }`}
              >
                <div className="relative overflow-hidden rounded-lg border border-[#E5E7EB] bg-white shadow-[0_20px_50px_rgba(11,37,69,0.14)]">

                  {/* ORANGE TOP ACCENT */}
                  <div className="absolute left-0 right-0 top-0 h-[3px] bg-[#FF7A00]" />

                  {/* DROPDOWN HEADER */}
                  <div className="border-b border-[#E5E7EB] bg-[#F8FAFC] px-5 pb-4 pt-6">
                    <p className="font-body text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF7A00]">
                      Explore Categories
                    </p>

                    <p className="mt-1.5 font-heading text-[18px] font-semibold tracking-[-0.02em] text-[#0B2545]">
                      Our Machinery
                    </p>

                    <p className="mt-1 font-body text-[12px] leading-5 text-[#64748B]">
                      Industrial equipment and solutions
                    </p>
                  </div>

                  {/* CATEGORY LINKS */}
                  <div className="p-2.5">
                    {machineryLinks.map((item) => (
                      <Link
                        key={item.number}
                        href={item.href}
                        onClick={() => setIsMachineryOpen(false)}
                        className="group flex items-center justify-between rounded-md border-l-2 border-transparent px-3.5 py-3 transition-all duration-200 hover:border-[#FF7A00] hover:bg-[#FFF7F0]"
                      >
                        <div className="flex items-center gap-3.5">
                          <span className="font-body text-[11px] font-semibold tabular-nums text-[#94A3B8] transition-colors duration-200 group-hover:text-[#FF7A00]">
                            {item.number}
                          </span>

                          <span className="font-body text-[13px] font-medium text-[#1F2937] transition-colors duration-200 group-hover:text-[#0B2545]">
                            {item.label}
                          </span>
                        </div>

                        <ArrowUpRight
                          size={15}
                          className=" -translate-x-1 text-[#FF7A00] opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100"
                        />
                      </Link>
                    ))}
                  </div>

                  {/* DROPDOWN FOOTER */}
                  <div className="border-t border-[#E5E7EB] bg-[#F8FAFC] px-5 py-3.5">
                    <p className="font-body text-[10px] font-medium uppercase tracking-[0.12em] text-[#64748B]">
                      Keo Kartz
                      <span className="mx-2 text-[#FF7A00]">/</span>
                      Machinery Solutions
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* REMAINING NAV LINKS */}
            {navLinks.slice(2).map((item) => {
              const active = isLinkActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`${navLinkClass(active)} ${underlineClass(
                    active
                  )} hover:after:scale-x-100`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* DESKTOP WHATSAPP CTA */}
          <div className="hidden justify-self-end lg:block">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Enquire now on WhatsApp"
              className="group inline-flex items-center gap-[8px] rounded-[6px] bg-[#FF7A00] px-6 py-3 font-body text-[15px] font-medium leading-5 text-white transition-colors duration-200 hover:bg-[#E96F00]"
            >
              Enquire Now

              <ArrowUpRight
                size={17}
                strokeWidth={2}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>

          {/* MOBILE / TABLET MENU BUTTON */}
          <div className="flex justify-self-end lg:hidden">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen((previous) => !previous);
                setIsMobileMachineryOpen(false);
              }}
              aria-label={
                isMobileMenuOpen ? "Close menu" : "Open menu"
              }
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
              className="flex h-11 w-11 items-center justify-center rounded-lg text-[#0B2545] transition-colors duration-200 hover:bg-[#F3F4F6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A00]"
            >
              {isMobileMenuOpen ? (
                <X size={25} />
              ) : (
                <Menu size={25} />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* MOBILE / TABLET NAVIGATION */}
      <div
        id="mobile-navigation"
        aria-hidden={!isMobileMenuOpen}
        className={`overflow-hidden border-t border-[#E5E7EB] bg-white transition-[max-height,opacity] duration-300 ease-in-out lg:hidden ${
          isMobileMenuOpen
            ? "max-h-[calc(100dvh-72px)] overflow-y-auto opacity-100"
            : "pointer-events-none max-h-0 border-t-transparent opacity-0"
        }`}
      >
        <nav
          aria-label="Mobile navigation"
          className="container-custom flex flex-col py-4"
        >
          {/* TOP LINKS */}
          {navLinks.slice(0, 2).map((item) => {
            const active = isLinkActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                tabIndex={isMobileMenuOpen ? 0 : -1}
                aria-current={active ? "page" : undefined}
                className={`border-b border-[#F1F5F9] py-3.5 font-body text-[14px] font-medium leading-5 transition-colors duration-200 ${
                  active
                    ? "text-[#FF7A00]"
                    : "text-[#64748B] hover:text-[#FF7A00]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* MOBILE MACHINERY DROPDOWN */}
          <div className="border-b border-[#F1F5F9]">
            <button
              type="button"
              onClick={() =>
                setIsMobileMachineryOpen((previous) => !previous)
              }
              aria-expanded={isMobileMachineryOpen}
              className={`flex min-h-[50px] w-full items-center justify-between border-0 bg-transparent py-3.5 text-left font-body text-[14px] font-medium leading-5 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF7A00] ${
                isMachineryActive
                  ? "text-[#FF7A00]"
                  : "text-[#64748B] hover:text-[#FF7A00]"
              }`}
            >
              Machinery

              <ChevronDown
                size={17}
                className={`transition-transform duration-300 ${
                  isMobileMachineryOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <div
              className={`grid transition-[grid-template-rows,opacity] duration-300 ${
                isMobileMachineryOpen
                  ? "grid-rows-[1fr] opacity-100"
                  : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="mb-3 ml-2 flex flex-col border-l-2 border-[#FF7A00] pl-4">
                  {machineryLinks.map((item) => (
                    <Link
                      key={item.number}
                      href={item.href}
                      onClick={closeMobileMenu}
                      tabIndex={
                        isMobileMenuOpen && isMobileMachineryOpen
                          ? 0
                          : -1
                      }
                      className="py-3 font-body text-[13px] font-medium text-[#64748B] transition-colors duration-200 hover:text-[#FF7A00]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* REMAINING MOBILE LINKS */}
          {navLinks.slice(2).map((item) => {
            const active = isLinkActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMobileMenu}
                tabIndex={isMobileMenuOpen ? 0 : -1}
                aria-current={active ? "page" : undefined}
                className={`border-b border-[#F1F5F9] py-3.5 font-body text-[14px] font-medium leading-5 transition-colors duration-200 ${
                  active
                    ? "text-[#FF7A00]"
                    : "text-[#64748B] hover:text-[#FF7A00]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}

          {/* MOBILE WHATSAPP CTA */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={closeMobileMenu}
            tabIndex={isMobileMenuOpen ? 0 : -1}
            className="group mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-[6px] bg-[#FF7A00] px-5 py-3 font-body text-[14px] font-semibold text-white transition-colors duration-200 hover:bg-[#E96F00]"
          >
            Enquire Now

            <ArrowUpRight
              size={17}
              strokeWidth={2}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </a>
        </nav>
      </div>
    </header>
  );
}
