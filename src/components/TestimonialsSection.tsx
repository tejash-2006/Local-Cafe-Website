import { motion } from 'motion/react';
import { ArrowUpRight, Star } from 'lucide-react';
import { CAFE_CONFIG } from '../config/cafeConfig';

export function TestimonialsSection() {
  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-[#EAE0D0] text-[#211D19] py-20 md:py-24 border-t border-[#B9A58C]/35"
    >
      <div className="max-w-[1320px] mx-auto px-5 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-[680px]">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#F26A21] font-bold">
              {CAFE_CONFIG.testimonials.kicker}
            </p>
            <h2
              id="testimonials-heading"
              className="font-mono font-bold tracking-[-0.02em] leading-[1.12] text-[#211D19] text-[clamp(1.75rem,3vw,2.65rem)]"
            >
              {CAFE_CONFIG.testimonials.heading}
            </h2>
            <p className="text-sm text-[#30271F]/80">
              {CAFE_CONFIG.testimonials.disclaimer}
            </p>
          </div>

          <a
            href={CAFE_CONFIG.location.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-lg border border-[#30271F]/30 hover:border-[#F26A21] bg-[#F5EFE5] text-[#211D19] hover:text-[#F26A21] font-mono text-xs font-bold uppercase tracking-[0.06em] transition-colors whitespace-nowrap shrink-0 self-start"
          >
            <span>See Google Reviews</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CAFE_CONFIG.testimonials.items.map((review, idx) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-2xl bg-[#F5EFE5] border border-[#B9A58C]/40 p-6 md:p-7 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#F26A21] font-bold">
                    {review.label}
                  </span>
                  <div
                    className="flex items-center gap-0.5 text-[#F26A21]"
                    aria-label={`${review.rating} out of 5 stars sample rating`}
                  >
                    {Array.from({ length: review.rating }).map((_, starIdx) => (
                      <Star
                        key={starIdx}
                        className="w-3.5 h-3.5 fill-current"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>

                <blockquote className="text-base leading-[1.6] text-[#211D19]">
                  {review.quote}
                </blockquote>
              </div>

              <footer className="pt-4 border-t border-[#B9A58C]/35 text-xs space-y-0.5">
                <p className="font-mono font-bold text-[#30271F]">
                  {review.authorLabel}
                </p>
                <p className="text-[#30271F]/70">{review.context}</p>
              </footer>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
