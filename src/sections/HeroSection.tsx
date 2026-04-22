import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { trpc } from '@/providers/trpc';

export default function HeroSection() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const { data: settings } = trpc.site.list.useQuery();

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  function scrollToNext() {
    const el = document.querySelector('#about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  const titleLine1 = settings?.hero_title_line1 ?? '守护网络疆域';
  const titleLine2 = settings?.hero_title_line2 ?? '构筑安全防线';
  const slogan = settings?.hero_slogan ?? '沈阳化工大学网络安全协会 — 以攻促防，以赛代练';
  const subtitle = settings?.hero_subtitle ?? 'EST. 2018 // SYUCT CSA';

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative flex items-center justify-center"
      style={{ height: '100vh', zIndex: 2 }}
    >
      <div className="section-container text-center relative">
        <div
          className={`mb-6 transition-all duration-1000 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
          }`}
        >
          <span className="font-mono-code text-xs md:text-sm tracking-[0.3em] text-[#00E5FF] opacity-70">
            {'<SYUCT_CYBERSECURITY_ASSOCIATION />'}
          </span>
        </div>

        <h1
          className={`font-display font-bold leading-tight tracking-tight mb-8 transition-all duration-1000 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
          style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
        >
          <span className="block text-white">{titleLine1}</span>
          <span className="block text-gradient-cyan mt-2">{titleLine2}</span>
        </h1>

        <p
          className={`text-[rgba(255,255,255,0.6)] text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-12 transition-all duration-1000 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {slogan}
          <br />
          <span className="font-mono-code text-sm text-[#F5A623] opacity-60">
            {subtitle}
          </span>
        </p>

        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center transition-all duration-1000 delay-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <a
            href="#about"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="group relative inline-flex items-center justify-center px-8 py-3 font-display font-semibold text-sm tracking-wider text-[#050A14] bg-[#00E5FF] rounded-sm overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.4)]"
          >
            <span className="relative z-10">探索协会</span>
            <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          </a>
          <a
            href="#join"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#join')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center justify-center px-8 py-3 font-display font-semibold text-sm tracking-wider text-[#00E5FF] border border-[rgba(0,229,255,0.3)] rounded-sm transition-all duration-300 hover:border-[#00E5FF] hover:bg-[rgba(0,229,255,0.05)]"
          >
            加入我们
          </a>
        </div>
      </div>

      <button
        onClick={scrollToNext}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[rgba(255,255,255,0.4)] hover:text-[#00E5FF] transition-colors duration-300 group cursor-pointer"
        aria-label="Scroll down"
      >
        <span className="font-mono-code text-[10px] tracking-[0.2em]">SCROLL</span>
        <ChevronDown className="w-5 h-5 animate-bounce" />
      </button>
    </section>
  );
}
