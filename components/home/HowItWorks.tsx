
"use client";

import { useEffect, useRef, useState } from "react";
import {
  Search,
  ClipboardList,
  MessageCircle,
  UsersRound,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Explore Available Machinery",
    description:
      "Browse our machinery categories and discover equipment that matches your production requirements.",
    icon: Search,
  },
  {
    number: "02",
    title: "Review Machine Details",
    description:
      "Explore machine photographs, specifications, condition and other available details before making an enquiry.",
    icon: ClipboardList,
  },
  {
    number: "03",
    title: "Connect With Our Team",
    description:
      "Send an enquiry through WhatsApp to discuss machine availability, pricing and any questions you may have.",
    icon: MessageCircle,
  },
  {
    number: "04",
    title: "Discuss the Next Steps",
    description:
      "Get in touch with our team to clarify your requirements and discuss delivery arrangements and the next steps.",
    icon: UsersRound,
  },
];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  // SCROLL REVEAL
  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -30px 0px",
      }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F8FAFC] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-16 xl:px-20">

        {/* SECTION INTRO */}
        <div
          className={`mb-9 transition-all duration-700 ease-out motion-reduce:transition-none sm:mb-12 lg:mb-16 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          {/* Section label */}
          <span className="font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF7A00] sm:text-[11px]">
            How It Works
          </span>

          {/* Heading */}
          <h2 className="mt-4 max-w-[750px] font-heading text-[clamp(2rem,4vw,3.5rem)] font-bold leading-[1.15] tracking-[-0.04em] text-[#0B2545] sm:mt-5">
            A Clearer Way to Find
            <br className="hidden sm:block" />
            {" "}the <span className="text-[#FF7A00]">Right Machinery.</span>
          </h2>
        </div>

        {/* PROCESS STEPS */}
        <div className="grid grid-cols-1 border-l border-t border-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-4">

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <article
                key={step.number}
                className={`group relative flex min-h-[235px] flex-col border-b border-r border-[#E2E8F0] bg-transparent p-5 transition-all duration-500 ease-out hover:bg-white motion-reduce:transform-none motion-reduce:transition-none sm:min-h-[260px] sm:p-7 lg:min-h-[310px] lg:p-7 xl:p-8 ${
                  isVisible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-8 opacity-0"
                }`}
                style={{
                  transitionDelay: `${150 + index * 120}ms`,
                }}
              >
                {/* Orange corner marker */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[1px] -top-[1px] h-[9px] w-[9px] bg-[#FF7A00] transition-all duration-300 group-hover:h-3 group-hover:w-3"
                />

                {/* Top row */}
                <div className="flex items-center justify-between gap-3">
                  <span className="font-body text-[11px] font-semibold tracking-[0.14em] text-[#2563EB] sm:text-[12px]">
                    STEP {step.number}
                  </span>

                  <div className="flex size-10 shrink-0 items-center justify-center rounded-md bg-white text-[#0B2545] ring-1 ring-[#E2E8F0] transition-all duration-300 group-hover:bg-[#0B2545] group-hover:text-white group-hover:ring-[#0B2545] sm:size-11">
                    <Icon size={20} strokeWidth={1.7} />
                  </div>
                </div>

                {/* Step content */}
                <div className="mt-7 sm:mt-9 lg:mt-10">
                  <h3 className="max-w-[250px] font-heading text-[16px] font-semibold leading-[1.4] tracking-[-0.025em] text-[#0B2545] sm:text-[18px] xl:text-[19px]">
                    {step.title}
                  </h3>

                  <p className="mt-3 font-body text-[12px] leading-[1.9] text-[#64748B] sm:mt-4 sm:text-[13px]">
                    {step.description}
                  </p>
                </div>

                {/* Bottom hover accent */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FF7A00] transition-all duration-300 group-hover:w-full motion-reduce:transition-none"
                />
              </article>
            );
          })}

        </div>
      </div>
    </section>
  );
}
