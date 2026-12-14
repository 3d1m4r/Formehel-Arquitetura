import { useEffect, useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PORTFOLIO_IMAGES } from '../constants/site';

export function PortfolioSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const handleClose = useCallback(() => setActiveIndex(null), []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + PORTFOLIO_IMAGES.length) % PORTFOLIO_IMAGES.length,
    );
  }, []);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % PORTFOLIO_IMAGES.length,
    );
  }, []);

  useEffect(() => {
    if (activeIndex === null) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, handleClose, handlePrev, handleNext]);

  return (
    <section
      id="projetos"
      className="bg-[#0A0A0A] text-[#FFFFFF] py-24 sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-6 border-b border-white/15 pb-12 md:grid-cols-12 md:items-end"
        >
          <div className="md:col-span-6">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-normal leading-[1.06] tracking-[-0.015em] text-[#FFFFFF]">
              Projetos
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <p className="font-sans text-[15px] sm:text-base leading-relaxed text-[#D9D9D9]">
              Arquitetura e interiores desenvolvidos com atenção à funcionalidade, estética e identidade de cada espaço.
            </p>
          </div>
        </motion.div>

        {/* Editorial Asymmetric Gallery — Pure Photography, Zero Overlays */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 gap-y-10 sm:gap-y-14 md:grid-cols-12 md:gap-x-8 md:gap-y-20 lg:gap-x-12 lg:gap-y-24">
          {PORTFOLIO_IMAGES.map((image, index) => (
            <motion.div
              key={image.src}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className={image.colClass}
            >
              <button
                type="button"
                onClick={() => setActiveIndex(index)}
                aria-label={`Ampliar fotografia ${index + 1} de ${PORTFOLIO_IMAGES.length}`}
                className="group block w-full cursor-zoom-in overflow-hidden bg-[#171717] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <div className={`w-full overflow-hidden ${image.aspectClass}`}>
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
                  />
                </div>
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Unobstructed Fullscreen Lightbox */}
      {activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Visualização ampliada do projeto"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/96 p-4 sm:p-8"
          onClick={handleClose}
        >
          {/* Top Bar Counter & Close */}
          <div
            className="absolute top-0 left-0 right-0 flex items-center justify-between px-5 py-5 sm:px-8"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-sans text-xs font-medium tracking-[0.2em] text-[#888888] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(PORTFOLIO_IMAGES.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Fechar visualização"
              className="flex h-11 w-11 items-center justify-center text-white transition-opacity hover:opacity-70"
            >
              <X size={24} strokeWidth={1.5} />
            </button>
          </div>

          {/* Previous */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handlePrev();
            }}
            aria-label="Fotografia anterior"
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center bg-[#0A0A0A]/60 text-white transition-colors hover:bg-[#171717]"
          >
            <ChevronLeft size={24} strokeWidth={1.5} />
          </button>

          {/* Image Frame */}
          <div
            className="relative flex max-h-[82vh] max-w-[90vw] items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={PORTFOLIO_IMAGES[activeIndex].src}
              alt={PORTFOLIO_IMAGES[activeIndex].alt}
              className="max-h-[82vh] max-w-full object-contain"
            />
          </div>

          {/* Next */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleNext();
            }}
            aria-label="Próxima fotografia"
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 z-10 flex h-12 w-12 items-center justify-center bg-[#0A0A0A]/60 text-white transition-colors hover:bg-[#171717]"
          >
            <ChevronRight size={24} strokeWidth={1.5} />
          </button>
        </div>
      )}
    </section>
  );
}
