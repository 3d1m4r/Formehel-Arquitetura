import { motion } from 'motion/react';
import { EXECUTION_IMAGE } from '../constants/site';

export function ExecutionSection() {
  return (
    <section
      id="acompanhamento"
      className="bg-[#0A0A0A] text-[#FFFFFF] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="font-sans text-xs font-medium tracking-[0.22em] text-[#888888] uppercase">
              Acompanhamento
            </p>

            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[3rem] font-normal leading-[1.1] tracking-[-0.015em] text-[#FFFFFF]">
              O projeto ganha vida na execução.
            </h2>

            <div className="mt-8 space-y-5 max-w-xl font-sans text-[15px] sm:text-base leading-[1.75] text-[#D9D9D9]">
              <p>
                Um bom projeto precisa ser bem planejado, mas também exige atenção durante sua execução.
              </p>
              <p>
                O acompanhamento próximo permite observar cada etapa da obra, orientar decisões e buscar a fidelidade entre o que foi projetado e o que será construído.
              </p>
              <p>
                Na Formehel Arquitetura, o cuidado com os detalhes acompanha o projeto desde o planejamento até sua materialização.
              </p>
            </div>

            <div className="mt-10 border-t border-white/20 pt-7 max-w-xl">
              <p className="font-serif italic text-xl sm:text-2xl leading-snug text-[#FFFFFF]">
                Do planejamento à execução, cada detalhe importa.
              </p>
            </div>
          </motion.div>

          {/* Architectural Environment Visual */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 lg:col-start-8"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-[#171717]">
              <img
                src={EXECUTION_IMAGE}
                alt="Espaço arquitetônico planejado pela Formehel Arquitetura"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
