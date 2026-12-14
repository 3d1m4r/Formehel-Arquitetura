import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS, WHATSAPP_URL } from '../constants/site';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled || mobileOpen
            ? 'bg-[#FFFFFF]/95 backdrop-blur-md text-[#0A0A0A] border-b border-[#D9D9D9]'
            : 'bg-transparent text-[#FFFFFF]'
        }`}
      >
        <div className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          {/* Left: Brand Lockup */}
          <a
            href="#inicio"
            onClick={() => setMobileOpen(false)}
            className="group flex flex-col leading-none whitespace-nowrap shrink-0"
            aria-label="Müller Formehel — Formehel Arquitetura, ir para o início"
          >
            <span className="font-serif text-xl sm:text-[22px] font-medium tracking-[-0.01em]">
              Müller Formehel
            </span>
            <span
              className={`mt-1 font-sans text-[9.5px] font-medium tracking-[0.26em] uppercase transition-colors duration-300 ${
                scrolled || mobileOpen ? 'text-[#888888]' : 'text-white/80'
              }`}
            >
              FORMEHEL ARQUITETURA
            </span>
          </a>

          {/* Desktop Navigation & Primary CTA */}
          <div className="hidden lg:flex items-center gap-7 xl:gap-9">
            <nav aria-label="Navegação principal" className="flex items-center gap-5 xl:gap-7">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative py-1 text-[13px] font-medium tracking-[0.02em] whitespace-nowrap shrink-0 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                    scrolled
                      ? 'text-[#171717] hover:text-[#0A0A0A] after:bg-[#0A0A0A]'
                      : 'text-white/90 hover:text-white after:bg-white'
                  }`}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`px-5 py-2.5 text-[12.5px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 transition-colors duration-200 ${
                scrolled
                  ? 'bg-[#0A0A0A] text-[#FFFFFF] hover:bg-[#171717]'
                  : 'bg-[#FFFFFF] text-[#0A0A0A] hover:bg-[#F4F4F2]'
              }`}
            >
              Solicitar orçamento
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            className="flex lg:hidden h-11 w-11 items-center justify-center -mr-2 transition-opacity hover:opacity-75"
          >
            {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-30 flex flex-col justify-between bg-[#FFFFFF] px-6 pt-28 pb-10 text-[#0A0A0A] lg:hidden"
        >
          <nav aria-label="Menu mobile" className="flex flex-col border-t border-[#D9D9D9]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#D9D9D9] py-4 font-serif text-2xl font-normal tracking-tight text-[#0A0A0A] transition-colors hover:text-[#888888]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-8">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center bg-[#0A0A0A] px-6 py-4 text-sm font-medium tracking-[0.04em] text-[#FFFFFF] transition-colors hover:bg-[#171717]"
            >
              Solicitar orçamento
            </a>
          </div>
        </div>
      )}
    </>
  );
}
