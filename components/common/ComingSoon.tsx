
import Link from "next/link";

export default function ComingSoon() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-white px-5 py-20">
      <div className="text-center">
        <h1 className="font-heading text-3xl font-bold tracking-tight text-[#0B2545] sm:text-5xl">
          Still Developing.
          <span className="block mt-2 text-[#FF7A00]">
            Coming Soon
          </span>
        </h1>

        <Link
          href="/"
          className="mt-8 inline-flex min-h-12 items-center justify-center bg-[#FF7A00] px-8 py-3 font-body text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#0B2545] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF7A00]"
        >
          Go to Home
        </Link>
      </div>
    </main>
  );
}
