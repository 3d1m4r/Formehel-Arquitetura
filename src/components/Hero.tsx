import { motion } from 'motion/react';
import { HERO_IMAGES, WHATSAPP_URL } from '../constants/site';

export function Hero() {
  return (
    <section
      id="inicio"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-[#0A0A0A] text-[#FFFFFF]"
    >
      {/* Full-bleed edge-to-edge architectural photography */}
      <img
        src={HERO_IMAGES.desktop}
        alt="Projeto residencial contemporâneo da Formehel Arquitetura"
        className="hidden md:block absolute inset-0 h-full w-full object-cover object-[center_44%]"
        fetchPriority="high"
      />
      <img
        src={HERO_IMAGES.mobile}
        alt="Projeto arquitetônico contemporâneo da Formehel Arquitetura"
        className="md:hidden absolute inset-0 h-full w-full object-cover object-center"
        fetchPriority="high"
      />

      {/* Subtle top scrim for header legibility without darkening the sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0A0A0A]/55 to-transparent"
      />

      {/* Measured bottom scrim for bottom-left editorial typography contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] bg-gradient-to-t from-[#0A0A0A]/80 via-[#0A0A0A]/35 to-transparent"
      />

      {/* Editorial Hero Content positioned in lower-left region */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] items-end px-5 pb-12 sm:px-8 sm:pb-16 lg:px-12 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl"
        >
          <p className="font-sans text-[11px] sm:text-xs font-medium tracking-[0.26em] text-white/85 uppercase">
            MÜLLER FORMEHEL &nbsp;·&nbsp; FORMEHEL ARQUITETURA
          </p>

          <h1 className="mt-3 font-serif text-[2.5rem] sm:text-[3.5rem] lg:text-[4.25rem] font-normal leading-[1.04] tracking-[-0.015em] text-white">
            Arquitetura pensada nos detalhes.
          </h1>

          <p className="mt-4 max-w-lg font-sans text-sm sm:text-base font-normal leading-relaxed text-white/90">
            Projetos arquitetônicos e interiores que conectam planejamento, funcionalidade e execução.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5 sm:gap-4">
            <a
              href="#projetos"
              className="inline-flex min-h-[44px] items-center justify-center bg-[#FFFFFF] px-6 py-3 text-[13px] font-medium tracking-[0.03em] text-[#0A0A0A] whitespace-nowrap transition-colors duration-200 hover:bg-[#F4F4F2]"
            >
              Conhecer projetos
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center border border-white/75 bg-[#0A0A0A]/35 backdrop-blur-xs px-6 py-3 text-[13px] font-medium tracking-[0.03em] text-[#FFFFFF] whitespace-nowrap transition-colors duration-200 hover:bg-[#FFFFFF] hover:text-[#0A0A0A]"
            >
              Solicitar orçamento
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
