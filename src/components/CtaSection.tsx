import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { WHATSAPP_URL } from '../constants/site';

export function CtaSection() {
  return (
    <section
      id="orcamento"
      className="bg-[#F4F4F2] text-[#0A0A0A] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="font-sans text-xs font-medium tracking-[0.22em] text-[#888888] uppercase">
            Atendimento
          </p>

          <h2 className="mt-4 font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.08] tracking-[-0.015em] text-[#0A0A0A]">
            Vamos tirar seu projeto do papel?
          </h2>

          <p className="mx-auto mt-6 max-w-xl font-sans text-[15px] sm:text-base leading-[1.75] text-[#171717]">
            Entre em contato com Müller Formehel e solicite um orçamento para seu projeto de arquitetura ou interiores.
          </p>

          <div className="mt-10">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[50px] items-center justify-center gap-2.5 bg-[#0A0A0A] px-8 py-4 text-[13px] font-medium tracking-[0.04em] text-[#FFFFFF] whitespace-nowrap transition-colors duration-200 hover:bg-[#171717]"
            >
              <span>Solicitar orçamento pelo WhatsApp</span>
              <ArrowUpRight size={16} strokeWidth={1.6} aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
