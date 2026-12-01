
"use client";

import { useEffect, useRef, useState } from "react";
import {
  ScanSearch,
  Timer,
  MapPinned,
  Settings,
  MessageCircle,
  Handshake,
} from "lucide-react";

const statistics = [
  {
    value: 100,
    suffix: "+",
    label: "Machines Sold",
    display: "100+",
  },
  {
    value: 5,
    suffix: "+",
    label: "Years Experience",
    display: "5+",
  },
  {
    value: 0,
    suffix: "",
    label: "India Delivery",
    display: "PAN",
    isText: true,
  },
  {
    value: 100,
    suffix: "%",
    label: "Verified Machines",
    display: "100%",
  },
];

const benefits = [
  {
    number: "01",
    title: "Physically Inspected Machines",
    description:
      "Every listed machine undergoes a physical inspection to help buyers understand its condition before making a decision.",
    icon: ScanSearch,
  },
  {
    number: "02",
    title: "Verified Running Hours",
    description:
      "We verify available machine running-hour readings and relevant details, giving buyers better clarity before investing.",
    icon: Timer,
  },
  {
    number: "03",
    title: "Pan India Reach",
    description:
      "Buyers and sellers from across India trust Keo Kartz for smooth, hassle-free transactions.",
    icon: MapPinned,
  },
  {
    number: "04",
    title: "Genuine Spare Parts",
    description:
      "We also supply new genuine spare parts to support your machinery requirements and keep your operations running.",
    icon: Settings,
  },
  {
    number: "05",
    title: "Quick & Direct Enquiries",
    description:
      "Connect with our team directly through WhatsApp or phone to discuss machine availability, specifications and your requirements.",
    icon: MessageCircle,
  },
  {
    number: "06",
    title: "Transparent Dealings",
    description:
      "Clear communication, accurate machine information and straightforward dealings, with no hidden fees or inflated specifications.",
    icon: Handshake,
  },
];

export default function WhyChooseUs() {
  const sectionRef = useRef<HTMLElement>(null);

  const [isVisible, setIsVisible] = useState(false);
  const [statsStarted, setStatsStarted] = useState(false);
  const [shineStarted, setShineStarted] = useState(false);
  const [counts, setCounts] = useState([0, 0, 0, 0]);

  // REVEAL SECTION WHEN IT ENTERS THE VIEWPORT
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
      { threshold: 0.12 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  // START STATISTICS AFTER THE INTRODUCTION REVEAL
  useEffect(() => {
    if (!isVisible) return;

    const timer = window.setTimeout(() => {
      setStatsStarted(true);
    }, 450);

    return () => window.clearTimeout(timer);
  }, [isVisible]);

  // COUNT-UP ANIMATION
  useEffect(() => {
    if (!statsStarted) return;

    const targets = [100, 5, 0, 100];

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {
      setCounts(targets);
      setShineStarted(true);
      return;
    }

    const duration = 1600;
    let startTime: number | null = null;
    let frameId = 0;

    const animate = (timestamp: number) => {
      if (startTime === null) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / duration,
        1
      );

      const easedProgress = 1 - Math.pow(1 - progress, 4);

      setCounts(
        targets.map((target) =>
          Math.floor(target * easedProgress)
        )
      );

      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setCounts(targets);
        setShineStarted(true);
      }
    };

    frameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frameId);
  }, [statsStarted]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="why-choose-heading"
      className="relative overflow-hidden bg-[#F8FAFC] py-16 sm:py-20 lg:py-28"
    >
      <div className="container-custom">

        {/* INTRODUCTION */}
        <div
          className={`grid gap-6 transition-all duration-700 ease-out motion-reduce:transition-none lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-16 ${
            isVisible
              ? "translate-y-0 opacity-100"
              : "translate-y-6 opacity-0"
          }`}
        >
          <div>
            <p className="font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF7A00] sm:text-[11px]">
              Why Keo Kartz
            </p>

            <h2
              id="why-choose-heading"
              className="mt-3 max-w-[680px] font-heading text-[clamp(2rem,5vw,2.875rem)] font-bold leading-[1.15] tracking-[-0.035em] text-[#0B2545] sm:mt-4"
            >
              A Trusted Partner for
              <span className="block text-[#FF7A00]">
                Industrial Machinery.
              </span>
            </h2>
          </div>

          <div className="max-w-[510px] lg:justify-self-end lg:pb-1">
            <span
              aria-hidden="true"
              className="mb-4 block h-[3px] w-12 bg-[#FF7A00] sm:mb-5"
            />

            <p className="font-body text-[13px] leading-[1.9] text-[#64748B] sm:text-[15px]">
              We make it easier to explore machinery options with
              clear information, practical guidance and a
              straightforward enquiry process, helping you make
              confident decisions for your business.
            </p>
          </div>
        </div>

        {/* STATISTICS */}
        <div
          className={`mt-10 border-y border-[#0B2545]/15 transition-all duration-500 ease-out motion-reduce:transition-none sm:mt-14 lg:mt-16 ${
            statsStarted
              ? "translate-y-0 opacity-100"
              : "translate-y-5 opacity-0"
          }`}
        >
          <div className="grid grid-cols-2 lg:grid-cols-4">
            {statistics.map((stat, index) => {
              const displayValue = stat.isText
                ? stat.display
                : `${counts[index]}${stat.suffix}`;

              return (
                <div
                  key={stat.label}
                  className={`stats-item relative flex min-h-[125px] flex-col justify-center px-3 py-6 transition-all duration-700 ease-out sm:min-h-[160px] sm:px-8 sm:py-8 lg:min-h-[185px] lg:px-9 ${
                    statsStarted
                      ? "translate-y-0 opacity-100"
                      : "translate-y-5 opacity-0"
                  } ${
                    index === 1 || index === 3
                      ? "border-l border-[#0B2545]/10"
                      : ""
                  } ${
                    index === 2
                      ? "border-t border-[#0B2545]/10 lg:border-l lg:border-t-0"
                      : ""
                  } ${
                    index === 3
                      ? "border-t border-[#0B2545]/10 lg:border-t-0"
                      : ""
                  }`}
                  style={{
                    transitionDelay: `${index * 120}ms`,
                  }}
                >
                  {/* STATISTIC NUMBER */}
                  <div
                    className={`stat-number font-heading text-[clamp(2.3rem,7vw,3.8rem)] font-bold leading-none tracking-[-0.045em] text-[#FF7A00] ${
                      shineStarted ? "stat-number-shine" : ""
                    }`}
                    data-value={displayValue}
                  >
                    {displayValue}
                  </div>

                  {/* STATISTIC LABEL */}
                  <p className="mt-3 font-body text-[9px] font-semibold uppercase tracking-[0.1em] text-[#0B2545]/65 sm:mt-4 sm:text-[11px] sm:tracking-[0.17em]">
                    {stat.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* SIX REASONS */}
        <div className="mt-12 sm:mt-16 lg:mt-20">

          {/* SECTION HEADING */}
          <div className="mb-7 flex flex-col justify-between gap-3 sm:mb-10 sm:flex-row sm:items-end">
            <div>
              <p className="font-body text-[10px] font-semibold uppercase tracking-[0.2em] text-[#FF7A00]">
                The Keo Kartz Advantage
              </p>

              <h3 className="mt-2 font-heading text-2xl font-bold tracking-[-0.025em] text-[#0B2545] sm:text-3xl">
                What Sets Us Apart
              </h3>
            </div>
          </div>

          {/* BENEFIT CARDS */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 lg:gap-5">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;

              return (
                <article
                  key={benefit.number}
                  className={`group relative min-h-[210px] overflow-hidden border border-[#E5E7EB] bg-white p-5 transition-all duration-500 ease-out hover:-translate-y-1 hover:border-[#FF7A00]/50 hover:shadow-[0_12px_30px_rgba(11,37,69,0.07)] motion-reduce:transform-none motion-reduce:transition-none sm:min-h-[230px] sm:p-7 ${
                    isVisible
                      ? "translate-y-0 opacity-100"
                      : "translate-y-6 opacity-0"
                  }`}
                  style={{
                    transitionDelay: `${180 + index * 100}ms`,
                  }}
                >
                  {/* BACKGROUND NUMBER */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 top-3 font-heading text-[56px] font-bold leading-none text-[#0B2545]/[0.045] transition-colors duration-300 group-hover:text-[#FF7A00]/[0.10]"
                  >
                    {benefit.number}
                  </span>

                  {/* ICON AND NUMBER */}
                  <div className="relative flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center border border-[#FF7A00]/25 bg-[#FFF4EA] text-[#FF7A00] transition-colors duration-300 group-hover:bg-[#FF7A00] group-hover:text-white">
                      <Icon size={19} strokeWidth={1.8} />
                    </span>

                    <span className="font-body text-[11px] font-semibold tracking-[0.12em] text-[#FF7A00]">
                      {benefit.number}
                    </span>
                  </div>

                  {/* TITLE */}
                  <h4 className="relative mt-5 max-w-[270px] font-heading text-base font-bold leading-snug text-[#0B2545] sm:mt-6 sm:text-[17px]">
                    {benefit.title}
                  </h4>

                  {/* DESCRIPTION */}
                  <p className="relative mt-3 font-body text-[12px] leading-[1.9] text-[#64748B] sm:text-[13px]">
                    {benefit.description}
                  </p>

                  {/* HOVER ACCENT */}
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FF7A00] transition-all duration-300 group-hover:w-full motion-reduce:transition-none"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
