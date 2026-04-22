import { useEffect, useRef, useState } from 'react';
import { Flag, Code, Lock, Globe, Trophy, BookOpen, Loader2 } from 'lucide-react';
import { trpc } from '@/providers/trpc';

const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Flag,
  Code,
  Lock,
  Globe,
  Trophy,
  BookOpen,
};

export default function TrainingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const { data: areas, isLoading } = trpc.training.list.useQuery();
  const { data: settings } = trpc.site.list.useQuery();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="training"
      className="relative py-32 md:py-48 overflow-hidden"
      style={{ zIndex: 2 }}
    >
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-hacker.jpg"
          alt=""
          className="w-full h-full object-cover opacity-15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050A14] via-transparent to-[#050A14]" />
      </div>

      <div className="section-container relative z-10">
        <div className="mb-20 text-center">
          <div
            className={`flex items-center justify-center gap-3 mb-6 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
            }`}
          >
            <span className="w-8 h-[1px] bg-[#F5A623]" />
            <span className="font-mono-code text-xs tracking-[0.3em] text-[#F5A623]">
              TRAINING_CTF
            </span>
            <span className="w-8 h-[1px] bg-[#F5A623]" />
          </div>
          <h2
            className={`font-display font-bold text-white leading-tight mb-6 transition-all duration-700 delay-100 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            {settings?.training_title ? (
              <>
                {settings.training_title.split('：')[0]}：
                <span className="text-[#00E5FF]">{settings.training_title.split('：')[1]}</span>
              </>
            ) : (
              <>实战演练：<span className="text-[#00E5FF]">以攻促防</span></>
            )}
          </h2>
          <p
            className={`text-[rgba(255,255,255,0.6)] text-base md:text-lg max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {settings?.training_subtitle ?? '从 CTF 竞赛到真实攻防演练，协会覆盖网络安全六大核心方向'}
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-[#00E5FF] animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {areas?.map((area, i) => {
              const Icon = iconMap[area.icon] ?? Flag;
              return (
                <div
                  key={area.id}
                  className={`glass-card rounded-lg p-8 group cursor-default transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(0,229,255,0.08)] ${
                    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: visible ? `${300 + i * 100}ms` : '0ms' }}
                >
                  <div
                    className="w-14 h-14 rounded-lg flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${area.color}12` }}
                  >
                    <Icon className="w-7 h-7" style={{ color: area.color }} />
                  </div>
                  <h3 className="font-display font-semibold text-xl text-white mb-3">
                    {area.title}
                  </h3>
                  <p className="text-sm text-[rgba(255,255,255,0.5)] leading-relaxed">
                    {area.description}
                  </p>
                  {area.tags && Array.isArray(area.tags) && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {area.tags.map((tag: string) => (
                        <span
                          key={tag}
                          className="font-mono-code text-[10px] px-2 py-1 rounded border border-[rgba(255,255,255,0.1)] text-[rgba(255,255,255,0.5)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
