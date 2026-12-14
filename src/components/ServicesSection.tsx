import { motion } from 'motion/react';
import { SERVICES } from '../constants/site';

export function ServicesSection() {
  return (
    <section
      id="servicos"
      className="bg-[#FFFFFF] text-[#0A0A0A] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky/Top Heading */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-sans text-xs font-medium tracking-[0.22em] text-[#888888] uppercase">
              Serviços
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.95rem] font-normal leading-[1.12] tracking-[-0.015em] text-[#0A0A0A]">
              Soluções em arquitetura e interiores.
            </h2>
          </motion.div>

          {/* Right Editorial List */}
          <div className="lg:col-span-7">
            <ol className="divide-y divide-[#D9D9D9] border-t border-b border-[#D9D9D9]">
              {SERVICES.map((service, index) => (
                <motion.li
                  key={service.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="grid grid-cols-1 gap-4 py-8 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-10"
                >
                  <span className="font-sans text-xs font-medium tracking-[0.18em] text-[#888888] tabular-nums sm:col-span-2">
                    {service.number}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-serif text-2xl sm:text-[1.75rem] font-normal tracking-[-0.01em] text-[#0A0A0A]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 max-w-xl font-sans text-[15px] leading-[1.7] text-[#171717]">
                      {service.description}
                    </p>
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
