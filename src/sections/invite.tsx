import { PlateLink } from "@/components/plate-link";
import { ProcessLine } from "@/components/process-line";
import { ScrubText } from "@/components/scrub-text";
import { telegramUrl } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { ONE_PATH } from "@/lib/one-shape";

export function Invite({ dict, home }: { dict: Dictionary; home: string }) {
  const { invite } = dict;
  return (
    <section
      aria-labelledby="invite-title"
      className="relative overflow-hidden bg-emerald px-(--gutter) py-24 text-white [--dim:0.7] [--plate-back:var(--ink)] lg:py-40"
    >
      <svg viewBox="0 0 44 100" className="absolute top-0 -right-6 h-full opacity-[.16] lg:right-[6%]" aria-hidden="true">
        <path d={ONE_PATH} fill="#04231a" />
      </svg>
      <div className="relative">
        <ScrubText as="h2" id="invite-title" text={invite.title} className="display max-w-[12ch] text-[clamp(3.6rem,12vw,12.5rem)]" />
        <div className="mt-10 lg:mt-14">
          <p className="max-w-xl text-xl leading-relaxed" data-reveal>
            {invite.body}
          </p>
          <div className="mt-8 flex flex-wrap gap-4" data-reveal>
            <PlateLink href={`${home}#contact`}>{invite.ctaForm}</PlateLink>
            <PlateLink href={telegramUrl} className="[--plate-front:#fff]">
              {invite.ctaTelegram}
            </PlateLink>
          </div>
        </div>
        <h3 className="mt-24 mb-8 text-xl font-semibold lg:mt-36">{invite.processTitle}</h3>
        <ProcessLine steps={invite.steps} />
      </div>
    </section>
  );
}
