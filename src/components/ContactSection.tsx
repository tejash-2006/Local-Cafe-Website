import { motion } from 'motion/react';
import { Instagram, MessageCircle, Phone } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig';

export function ContactSection() {
  return (
    <section
      id="contact"
      className="bg-[#F5EFE5] text-[#211D19] py-20 md:py-28 border-b border-[#B9A58C]/35"
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#EAE0D0] border border-[#B9A58C]/45 p-8 md:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
        >
          <div className="lg:col-span-7 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F26A21] font-bold">
              {CAFE_CONFIG.contactSection.kicker}
            </p>
            <h2 className="font-mono font-bold tracking-[-0.02em] leading-[1.1] text-[#211D19] text-[clamp(1.85rem,3.4vw,3.1rem)]">
              {CAFE_CONFIG.contactSection.heading}
            </h2>
            <p className="text-base md:text-lg leading-[1.65] text-[#30271F]/85 max-w-[50ch]">
              {CAFE_CONFIG.contactSection.supportingText}
            </p>

            <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-mono uppercase tracking-wider text-[#30271F]/75">
              <span>{CAFE_CONFIG.location.neighborhood}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{CAFE_CONFIG.hours.summary}</span>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-3.5">
            <a
              href={CAFE_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[52px] inline-flex items-center justify-between gap-3 bg-[#F26A21] hover:bg-[#30271F] text-[#211D19] hover:text-[#F5EFE5] font-mono text-xs md:text-sm font-bold uppercase tracking-[0.06em] px-6 py-4 rounded-xl transition-colors duration-200"
            >
              <span className="inline-flex items-center gap-2.5">
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </span>
              <span className="text-[11px] opacity-80 tabular-nums">
                {CAFE_CONFIG.contact.phoneDisplay}
              </span>
            </a>

            <a
              href={CAFE_CONFIG.contact.phoneHref}
              className="min-h-[52px] inline-flex items-center justify-between gap-3 bg-[#F5EFE5] hover:bg-[#30271F] text-[#211D19] hover:text-[#F5EFE5] border border-[#B9A58C]/50 font-mono text-xs md:text-sm font-bold uppercase tracking-[0.06em] px-6 py-4 rounded-xl transition-colors duration-200"
            >
              <span className="inline-flex items-center gap-2.5">
                <Phone className="w-5 h-5 text-[#F26A21]" aria-hidden="true" />
                <span>Call the Café</span>
              </span>
              <span className="text-[11px] opacity-80 tabular-nums">
                {CAFE_CONFIG.contact.phoneDisplay}
              </span>
            </a>

            <a
              href={CAFE_CONFIG.contact.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[52px] inline-flex items-center justify-between gap-3 bg-[#F5EFE5] hover:bg-[#30271F] text-[#211D19] hover:text-[#F5EFE5] border border-[#B9A58C]/50 font-mono text-xs md:text-sm font-bold uppercase tracking-[0.06em] px-6 py-4 rounded-xl transition-colors duration-200"
            >
              <span className="inline-flex items-center gap-2.5">
                <Instagram className="w-5 h-5 text-[#F26A21]" aria-hidden="true" />
                <span>Follow on Instagram</span>
              </span>
              <span className="text-[11px] opacity-80">
                {CAFE_CONFIG.contact.instagramHandle}
              </span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
