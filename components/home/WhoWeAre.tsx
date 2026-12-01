
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function WhoWeAre() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // Scroll reveal animation
  useEffect(() => {
    const element = sectionRef.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(element);
        }
      },
      {
        threshold: 0.12,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-white py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16 xl:px-20">

        {/* MOBILE SECTION LABEL */}
        <div
          className={`mb-5 transition-all duration-700 ease-out lg:hidden motion-reduce:transition-none ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <span className="font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF7A00] sm:text-[11px]">
            Who We Are
          </span>
        </div>

        <div className="grid items-center gap-10 sm:gap-12 lg:grid-cols-[1fr_1fr] lg:gap-14 xl:gap-16">

          {/* LEFT SIDE: IMAGE */}
          <div
            className={`relative mx-auto w-full max-w-[560px] transition-all duration-700 ease-out motion-reduce:transition-none ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            {/* Blue corner accent */}
            <div
              className="absolute -left-2.5 -top-2.5 z-10 h-16 w-16 border-l-[2px] border-t-[2px] border-[#2563EB] sm:-left-3 sm:-top-3 sm:h-24 sm:w-24"
              aria-hidden="true"
            />

            {/* Image */}
            <div className="group relative aspect-[1.08/1] w-full overflow-hidden bg-[#F3F4F6]">
              <Image
                src="/images/who-we-are.jpg"
                alt="Industrial machinery at a manufacturing facility"
                fill
                sizes="(max-width: 1024px) 100vw, 45vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.025] motion-reduce:transition-none"
              />

              {/* Subtle image overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2545]/55 via-transparent to-transparent" />

              {/* Brand label */}
              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-8">
                <div className="flex items-center gap-3 sm:gap-4">
                  <span className="h-10 w-[3px] shrink-0 bg-[#FF7A00]" />

                  <div>
                    <p className="font-logo text-xl font-extrabold tracking-[-0.04em] text-white sm:text-[25px]">
                      Keo <span className="text-[#FF7A00]">Kartz</span>
                    </p>

                    <p className="mt-1 font-body text-[9px] font-medium uppercase tracking-[0.15em] text-white/75 sm:text-[10px] sm:tracking-[0.2em]">
                      Industrial Machinery Solutions
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: CONTENT */}
          <div
            className={`flex flex-col lg:py-6 transition-all duration-700 delay-150 ease-out motion-reduce:transition-none ${
              isVisible
                ? "translate-y-0 opacity-100"
                : "translate-y-8 opacity-0"
            }`}
          >
            {/* DESKTOP SECTION LABEL */}
            <span className="mb-6 hidden font-body text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF7A00] lg:block">
              Who We Are
            </span>

            {/* Heading */}
            <h2 className="max-w-[560px] font-heading text-[clamp(2.2rem,3.8vw,3.75rem)] font-bold leading-[1.14] tracking-[-0.04em] text-[#0B2545]">
              Your Partner in
              <br className="hidden xl:block" />
              {" "}
              <span className="text-[#FF7A00]">
                Industrial Machinery.
              </span>
            </h2>

            {/* Description */}
            <div className="mt-5 max-w-[540px] space-y-4 sm:mt-7 sm:space-y-5">
              <p className="font-body text-[14px] leading-[1.9] text-[#475569] sm:text-base sm:leading-[2]">
                Keo Kartz specialises in supplying quality used industrial
                machinery, including injection moulding, blow moulding and PET
                moulding machines, along with auxiliary equipment and genuine
                spare parts.
              </p>

              <p className="font-body text-[14px] leading-[1.9] text-[#475569] sm:text-base sm:leading-[2]">
                We aim to make machinery enquiries straightforward through
                clear information, practical assistance and direct
                communication, helping businesses explore suitable machinery
                options for their requirements.
              </p>
            </div>

            {/* Text link */}
            <div className="mt-7 sm:mt-9">
              <Link
                href="/about"
                className="group inline-flex min-h-10 w-fit items-center gap-3 font-body text-[13px] font-semibold text-[#0B2545] transition-colors duration-300 hover:text-[#FF7A00] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A00] sm:text-[14px]"
              >
                Get to Know Keo Kartz

                <ArrowRight
                  size={18}
                  strokeWidth={1.8}
                  className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transition-none"
                />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
