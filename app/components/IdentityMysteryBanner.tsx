// Full-width banner for the identity detective game (static page in public/identity-mystery).
// The London night photo fills the card; the investigator stays pinned to the right edge at every width.

export default function IdentityMysteryBanner() {
  return (
    <section id="identity-mystery" className="scroll-mt-6 px-4 pt-10 sm:px-8">
      <a
        href="/identity-mystery"
        className="group relative block w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0b0d12] transition hover:border-[#c0261c]/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B14C]"
      >
        {/* tablet and desktop: the night scene fills the card behind the text */}
        <div className="absolute inset-0 hidden md:block" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/identity-mystery/img/bg-night.jpg" alt="" className="h-full w-full object-cover object-right" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#08090c] via-[#08090c]/85 to-[#08090c]/10" />
          <div className="absolute bottom-0 right-[6%] h-16 w-72 rounded-[50%] bg-[radial-gradient(rgba(255,230,170,.45),transparent_70%)]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/identity-mystery/img/det-stand.png"
            alt=""
            className="absolute bottom-0 right-[8%] h-[94%] w-auto drop-shadow-[0_0_14px_rgba(255,255,255,.3)] transition duration-500 group-hover:-translate-x-2"
          />
          <span className="absolute right-[30%] top-8 -rotate-[7deg] rounded-md border-4 border-[#ff4b3e] bg-[#120606]/85 px-4 py-1 [font-family:Arial,Helvetica,sans-serif] text-xl font-black uppercase tracking-[0.16em] text-[#ff5a4d] shadow-[0_8px_18px_rgba(0,0,0,.55)] [text-shadow:0_0_10px_rgba(255,75,62,.45)] lg:right-[28%]">
            Unsolved
          </span>
        </div>

        <div className="relative z-10 flex flex-col gap-3 px-6 pb-6 pt-7 sm:px-10 md:max-w-[60%] md:pb-12 md:pt-12 lg:max-w-[52%]">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-[#F2B14C]">
            New · Detective game · EN / ES
          </span>
          <h3 className="font-serif text-4xl font-black leading-[1.02] text-[#efe6d2] sm:text-5xl lg:text-6xl">
            An Identity Crime Mystery
          </h3>
          <span className="h-1.5 w-20 bg-[#c0261c]" aria-hidden="true" />
          <span className="text-sm font-semibold uppercase tracking-[0.24em] text-[#e0473c]">Identity Case Files</span>
          <p className="max-w-xl text-base text-gray-200 sm:text-lg">
            Something just went wrong at a London HQ on the night shift. Walk the building, interview the staff and
            name the culprit: a human, a machine or an AI agent. Each case is based on a real incident.
          </p>
          <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="rounded-lg bg-[#c0261c] px-6 py-3 font-bold uppercase tracking-wide text-white transition group-hover:translate-x-1">
              Open the first case file →
            </span>
            <span className="text-xs text-gray-400">3 real cases · About 5 minutes · Nothing is saved</span>
          </div>
        </div>

        {/* phones: the investigator stands under the text on the night photo */}
        <div className="relative h-64 overflow-hidden md:hidden" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/identity-mystery/img/bg-night.jpg" alt="" className="absolute inset-0 h-full w-full object-cover object-right" />
          <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#0b0d12] to-transparent" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/identity-mystery/img/det-stand.png"
            alt=""
            className="absolute bottom-0 right-6 h-[92%] w-auto drop-shadow-[0_0_12px_rgba(255,255,255,.3)]"
          />
          <span className="absolute left-6 top-14 -rotate-[7deg] rounded-md border-4 border-[#ff4b3e] bg-[#120606]/85 px-3 py-1 [font-family:Arial,Helvetica,sans-serif] text-lg font-black uppercase tracking-[0.16em] text-[#ff5a4d] [text-shadow:0_0_10px_rgba(255,75,62,.45)]">
            Unsolved
          </span>
        </div>
      </a>
    </section>
  );
}
