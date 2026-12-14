import { motion } from 'motion/react';
import { ARCHITECT_IMAGE } from '../constants/site';

export function AboutSection() {
  return (
    <section
      id="sobre"
      className="bg-[#FFFFFF] text-[#0A0A0A] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Portrait Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-[#171717]">
              <img
                src={ARCHITECT_IMAGE}
                alt="Retrato de Müller Formehel, arquiteto da Formehel Arquitetura"
                className="h-full w-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Editorial Narrative Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 lg:col-start-7"
          >
            <p className="font-sans text-xs font-medium tracking-[0.22em] text-[#888888] uppercase">
              Sobre
            </p>

            <h2 className="mt-4 font-serif text-3xl sm:text-4xl lg:text-[2.85rem] font-normal leading-[1.12] tracking-[-0.015em] text-[#0A0A0A]">
              Mais do que projetar, acompanhar cada detalhe.
            </h2>

            <div className="mt-8 space-y-5 max-w-xl font-sans text-[15px] sm:text-base leading-[1.75] text-[#171717]">
              <p>
                A arquitetura vai além da concepção de um projeto. Ela também está presente em cada etapa de sua execução.
              </p>
              <p>
                Na Formehel Arquitetura, o trabalho envolve planejamento, proximidade com o cliente e atenção aos detalhes durante o desenvolvimento da obra.
              </p>
              <p>
                O objetivo é acompanhar a execução para que as decisões tomadas no projeto sejam respeitadas e o resultado construído mantenha a fidelidade ao que foi planejado.
              </p>
            </div>

            <div className="mt-10 border-t border-[#D9D9D9] pt-7 max-w-xl">
              <p className="font-serif italic text-xl sm:text-2xl leading-snug text-[#0A0A0A]">
                Projetar é o começo. Acompanhar a execução faz parte do compromisso com o resultado.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
