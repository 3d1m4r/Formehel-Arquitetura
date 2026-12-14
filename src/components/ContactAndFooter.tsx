import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { INSTAGRAM_URL, MAPS_URL, NAV_ITEMS, WHATSAPP_URL } from '../constants/site';

export function ContactAndFooter() {
  const footerNav = NAV_ITEMS.filter((item) => item.href !== '#acompanhamento');

  return (
    <>
      <section
        id="contato"
        className="bg-[#FFFFFF] text-[#0A0A0A] py-24 sm:py-28 lg:py-32"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16"
          >
            {/* Studio Address */}
            <div className="lg:col-span-6">
              <p className="font-sans text-xs font-medium tracking-[0.24em] text-[#888888] uppercase">
                Localização e Contato
              </p>

              <h2 className="mt-4 font-serif text-3xl sm:text-4xl font-normal tracking-[-0.015em] text-[#0A0A0A]">
                FORMEHEL ARQUITETURA
              </h2>

              <address className="mt-6 not-italic font-sans text-[15px] sm:text-base leading-[1.75] text-[#171717]">
                R. 13 de Maio, 555 - St. Central, Araguaína - TO, 77803-130.
              </address>

              <div className="mt-8">
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#0A0A0A] px-6 py-3 text-[13px] font-medium tracking-[0.03em] text-[#0A0A0A] whitespace-nowrap transition-colors duration-200 hover:bg-[#0A0A0A] hover:text-[#FFFFFF]"
                >
                  <span>Ver localização</span>
                  <ArrowUpRight size={15} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Official Channels */}
            <div className="lg:col-span-5 lg:col-start-8 flex flex-col justify-end">
              <div className="divide-y divide-[#D9D9D9] border-t border-b border-[#D9D9D9]">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-6 transition-colors"
                >
                  <div>
                    <span className="block font-sans text-xs font-medium tracking-[0.18em] text-[#888888] uppercase">
                      WhatsApp
                    </span>
                    <span className="mt-1 block font-serif text-2xl font-normal text-[#0A0A0A] group-hover:text-[#888888] transition-colors">
                      Atendimento direto
                    </span>
                  </div>
                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.5}
                    className="text-[#0A0A0A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between py-6 transition-colors"
                >
                  <div>
                    <span className="block font-sans text-xs font-medium tracking-[0.18em] text-[#888888] uppercase">
                      Instagram
                    </span>
                    <span className="mt-1 block font-serif text-2xl font-normal text-[#0A0A0A] group-hover:text-[#888888] transition-colors">
                      @mullerformehel.arquiteto
                    </span>
                  </div>
                  <ArrowUpRight
                    size={20}
                    strokeWidth={1.5}
                    className="text-[#0A0A0A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <footer className="bg-[#0A0A0A] text-[#FFFFFF] pt-16 pb-12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-start">
            {/* Brand Identity */}
            <div className="md:col-span-5">
              <p className="font-serif text-2xl font-normal tracking-[-0.01em] text-[#FFFFFF]">
                Müller Formehel
              </p>
              <p className="mt-1 font-sans text-[10px] font-medium tracking-[0.26em] text-[#888888] uppercase">
                FORMEHEL ARQUITETURA
              </p>
              <p className="mt-4 font-sans text-sm text-[#D9D9D9]">
                Projetos arquitetônicos e interiores.
              </p>
            </div>

            {/* Links */}
            <nav
              aria-label="Navegação do rodapé"
              className="md:col-span-4 flex flex-wrap gap-x-7 gap-y-3"
            >
              {footerNav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="font-sans text-[13px] font-medium text-[#D9D9D9] whitespace-nowrap transition-colors hover:text-[#FFFFFF]"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {/* Direct Channels */}
            <div className="md:col-span-3 flex items-center gap-6 md:justify-end">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-[13px] font-medium text-[#D9D9D9] whitespace-nowrap transition-colors hover:text-[#FFFFFF]"
              >
                <span>Instagram</span>
                <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-sans text-[13px] font-medium text-[#D9D9D9] whitespace-nowrap transition-colors hover:text-[#FFFFFF]"
              >
                <span>WhatsApp</span>
                <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-14 border-t border-white/15 pt-8">
            <p className="font-sans text-xs text-[#888888]">
              © 2026 Formehel Arquitetura. Todos os direitos reservados.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
