// Full-width banner for the identity detective game (static page in public/identity-mystery).
// Same layout as the AI readiness banner: the London night photo fills the card, and the investigator
// and a case folder (same look as the game) stay on the right at every width.

import { Oswald, Special_Elite } from "next/font/google";

// Same typefaces as the game: Oswald for the stamp and tab, Special Elite for the photo caption.
const oswald = Oswald({ subsets: ["latin"], weight: "600", variable: "--font-imb-oswald" });
const elite = Special_Elite({ subsets: ["latin"], weight: "400", variable: "--font-imb-elite" });

// A case folder like the ones on the game's final screen: tab, "Confidential" strip, lined sheet behind,
// clipped polaroid of the HQ and an "Unsolved" ink stamp. Styles live in globals.css (.imb-*).
function CaseFolder({ className, small }: { className: string; small?: boolean }) {
  return (
    <div className={"imb-fold " + className}>
      <span className="imb-tab">IR-2026</span>
      {!small && (
        <p className="imb-conf">
          <span className="xl:hidden">CONFIDENTIAL</span>
          <span className="hidden xl:inline">CONFIDENTIAL · SECURITY OPERATIONS</span>
        </p>
      )}
      <div className={"imb-pol " + (small ? "bottom-[22%] left-[9%] w-[62%]" : "bottom-[27%] left-[10%] w-[66%]")}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/identity-mystery/img/hq.jpg" alt="" />
        <span>{small ? "HQ, London" : "HQ, London · night shift"}</span>
      </div>
      <span
        className={
          "imb-stp " +
          (small ? "bottom-[9%] right-[6%] !px-2 !py-0.5 !text-[19px]" : "bottom-[10%] right-[7%] !px-2 !text-[16px] lg:!px-3 lg:!text-[21px] xl:!text-[26px]")
        }
      >
        Unsolved
      </span>
    </div>
  );
}

export default function IdentityMysteryBanner() {
  return (
    <section id="identity-mystery" className={`${oswald.variable} ${elite.variable} scroll-mt-6 px-4 pt-10 sm:px-8`}>
      <a
        href="/identity-mystery"
        className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d12] transition hover:border-[#c0261c]/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B14C] md:flex md:h-full md:items-center"
      >
        {/* tablet and desktop: the night scene fills the card behind the text */}
        <div className="absolute inset-0 hidden md:block" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/identity-mystery/img/bg-night.jpg" alt="" className="h-full w-full object-cover object-right-bottom" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090c] via-[#08090c]/85 to-[#08090c]/10" />
          <div className="absolute bottom-0 right-[6%] h-16 w-72 rounded-[50%] bg-[radial-gradient(rgba(255,230,170,.45),transparent_70%)]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/identity-mystery/img/det-stand.png"
            alt=""
            className="absolute bottom-0 right-[6%] h-[92%] w-auto drop-shadow-[0_0_14px_rgba(255,255,255,.3)] transition duration-500 group-hover:-translate-x-2"
          />
          <CaseFolder className="right-[21%] top-[20%] h-[56%] w-[165px] -rotate-[3deg] lg:right-[24%] lg:top-[14%] lg:h-[64%] lg:w-[225px] xl:right-[20%] xl:top-[12%] xl:h-[70%] xl:w-[290px]" />
        </div>

        <div className="relative z-10 flex flex-col gap-3 px-6 pb-2 pt-7 sm:px-10 md:max-w-[58%] md:pb-12 md:pt-12 lg:max-w-[50%]">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F2B14C]">
            New · Detective game · EN / ES
          </span>
          <h3 className="font-serif text-4xl font-black leading-none text-[#efe6d2] sm:text-5xl lg:text-6xl">
            An Identity Crime Mystery
          </h3>
          <span className="text-sm font-semibold uppercase tracking-[0.24em] text-[#e0473c]">Identity Case Files</span>
          <p className="max-w-xl text-base text-gray-200 sm:text-lg">
            Night shift at a London HQ, and something just went wrong. Interview the staff and name the culprit: a
            human, a machine or an AI agent.{" "}
            <span className="font-semibold text-[#F2B14C]">
              Real breaches that caught real companies out. Can you crack all three?
            </span>
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="rounded-full bg-[#c0261c] px-6 py-3 font-bold text-white transition group-hover:translate-x-1">
              Open the first case file →
            </span>
            <span className="text-xs text-gray-400">3 real cases · About 5 minutes · Nothing is saved</span>
          </div>
        </div>

        {/* phones: the scene sits under the text, with the investigator and the HQ polaroid */}
        <div className="relative h-52 overflow-hidden sm:h-60 md:hidden" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/identity-mystery/img/bg-night.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-right-bottom" />
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0b0d12] to-transparent" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/identity-mystery/img/det-stand.png"
            alt=""
            className="absolute bottom-0 right-6 h-[94%] w-auto drop-shadow-[0_0_12px_rgba(255,255,255,.3)]"
          />
          <CaseFolder small className="left-4 top-7 h-[80%] w-[190px] -rotate-[3deg] sm:w-[220px]" />
        </div>
      </a>
    </section>
  );
}
