import { useEffect, useRef, useState } from 'react';
import { Server, FileCode, Bug, Key, Database, Wifi, Loader2 } from 'lucide-react';
import { trpc } from '@/providers/trpc';

const iconMap: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  Server,
  FileCode,
  Bug,
  Key,
  Database,
  Wifi,
};

export default function TechStackSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const { data: stacks, isLoading } = trpc.techStack.list.useQuery();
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
      id="ctf"
      className="relative py-32 md:py-48"
      style={{ zIndex: 2 }}
    >
      <div
        className="absolute inset-0 z-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,229,255,0.5) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="section-container relative z-10">
        <div className="mb-20">
          <div
            className={`flex items-center gap-3 mb-6 transition-all duration-700 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'
            }`}
          >
            <span className="w-12 h-[1px] bg-[#00E5FF]" />
            <span className="font-mono-code text-xs tracking-[0.3em] text-[#00E5FF]">
              TECH_STACK
            </span>
          </div>
          <h2
            className={`font-display font-bold text-white leading-tight mb-6 transition-all duration-700 delay-100 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            {settings?.techstack_title ? (
              <>
                {settings.techstack_title.replace('技术栈', '')}
                <span className="text-[#00E5FF]">技术栈</span>
              </>
            ) : (
              <>前沿<span className="text-[#00E5FF]">技术栈</span></>
            )}
          </h2>
          <p
            className={`text-[rgba(255,255,255,0.6)] text-base md:text-lg max-w-3xl leading-relaxed transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {settings?.techstack_subtitle ?? '协会覆盖网络安全六大技术支柱，为成员提供系统化的技术成长路径，从 Web 攻防到内核漏洞挖掘，构建完整的安全知识体系。'}
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-[#00E5FF] animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stacks?.map((stack, i) => {
              const Icon = iconMap[stack.icon] ?? Server;
              return (
                <div
                  key={stack.id}
                  className={`glass-card rounded-lg p-8 group transition-all duration-500 hover:scale-[1.02] ${
                    visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: visible ? `${300 + i * 100}ms` : '0ms' }}
                >
                  <div className="flex items-center gap-4 mb-5">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${stack.color}12` }}
                    >
                      <Icon className="w-6 h-6" style={{ color: stack.color }} />
                    </div>
                    <h3 className="font-display font-semibold text-xl text-white">
                      {stack.title}
                    </h3>
                  </div>

                  <p className="text-sm text-[rgba(255,255,255,0.5)] leading-relaxed mb-5">
                    {stack.description}
                  </p>

                  {stack.tags && Array.isArray(stack.tags) && (
                    <div className="flex flex-wrap gap-2">
                      {stack.tags.map((tag: string) => (
                        <span
                          key={tag}
                          className="font-mono-code text-[10px] px-2 py-1 rounded border border-[rgba(255,255,255,0.1)] text-[rgba(255,255,255,0.5)] transition-colors duration-300 group-hover:border-[rgba(0,229,255,0.2)] group-hover:text-[rgba(255,255,255,0.7)]"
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
