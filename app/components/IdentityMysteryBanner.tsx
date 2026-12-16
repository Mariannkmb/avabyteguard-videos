// Full-width banner for the identity detective game (static page in public/identity-mystery).
// Same layout as the AI readiness banner: the London night photo fills the card, the investigator and
// the HQ polaroid with its "Unsolved" stamp stay on the right at every width.

const stamp =
  "absolute z-10 -rotate-[7deg] rounded-md border-4 border-[#ff4b3e] bg-[#120606]/85 font-black uppercase tracking-[0.16em] text-[#ff5a4d] shadow-[0_8px_18px_rgba(0,0,0,.55)] [font-family:Arial,Helvetica,sans-serif] [text-shadow:0_0_10px_rgba(255,75,62,.45)]";

function Polaroid({ className, caption }: { className: string; caption: boolean }) {
  return (
    <div className={"absolute rotate-[5deg] bg-white p-1.5 shadow-[0_14px_30px_rgba(0,0,0,.6)] " + className}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/identity-mystery/img/hq.jpg" alt="" className="block aspect-[4/3] w-full object-cover" />
      {caption ? (
        <span className="block whitespace-nowrap px-0.5 pb-0.5 pt-1.5 font-mono text-[11px] text-[#333]">
          HQ, London · night shift
        </span>
      ) : (
        <span className="block h-3" />
      )}
    </div>
  );
}

function CaseFolder({ className }: { className: string }) {
  return (
    <div className={"absolute " + className}>
      {/* sheet of paper sticking out of the folder */}
      <div className="absolute -top-2 left-[8%] h-[60%] w-[84%] rotate-[3deg] rounded-sm bg-[#f3ecdc] shadow-[0_2px_6px_rgba(0,0,0,.35)]" />
      {/* tab */}
      <div className="absolute -top-5 left-3 h-7 w-[38%] rounded-t-lg bg-[#d8ae55]" />
      {/* front cover */}
      <div className="absolute inset-0 rounded-md rounded-tl-none bg-gradient-to-br from-[#e6c473] via-[#d8ae55] to-[#b98b35] shadow-[0_16px_34px_rgba(0,0,0,.65)]">
        <div className="absolute inset-x-3 top-3 h-px bg-[#8a6424]/30" />
        <span className="absolute bottom-3 left-4 hidden whitespace-nowrap font-mono text-[10px] lg:block font-bold uppercase tracking-[0.2em] text-[#5a4220]/80">
          Case file · Confidential
        </span>
      </div>
    </div>
  );
}

export default function IdentityMysteryBanner() {
  return (
    <section id="identity-mystery" className="scroll-mt-6 px-4 pt-10 sm:px-8">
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
          <CaseFolder className="right-[17%] top-[9%] h-[52%] w-[190px] -rotate-[4deg] lg:right-[19.5%] lg:h-[64%] lg:w-[270px]" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/identity-mystery/img/det-stand.png"
            alt=""
            className="absolute bottom-0 right-[6%] h-[92%] w-auto drop-shadow-[0_0_14px_rgba(255,255,255,.3)] transition duration-500 group-hover:-translate-x-2"
          />
          <Polaroid caption className="right-[21%] top-[11%] w-[140px] lg:right-[24%] lg:w-[180px]" />
          <span className={stamp + " right-[19%] top-[48%] px-3 py-1 text-base lg:right-[22%] lg:px-4 lg:text-xl"}>Unsolved</span>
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
            human, a machine or an AI agent. Every case is based on a real incident.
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
          <CaseFolder className="left-3 top-6 h-[76%] w-[175px] -rotate-[4deg] sm:w-[200px]" />
          <Polaroid caption={false} className="left-7 top-8 w-[120px] sm:w-[140px]" />
          <span className={stamp + " left-5 top-[62%] px-3 py-0.5 text-base"}>Unsolved</span>
        </div>
      </a>
    </section>
  );
}
