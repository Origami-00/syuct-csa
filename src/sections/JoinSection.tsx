import { useEffect, useRef, useState } from 'react';
import { Github, Mail, MapPin, ArrowRight, ExternalLink } from 'lucide-react';
import { trpc } from '@/providers/trpc';

export default function JoinSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const { data: settings } = trpc.site.list.useQuery();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const title = settings?.join_title ?? '下一个席位，虚位以待';
  const desc = settings?.join_description ?? '无论你是零基础的安全小白，还是身经百战的 CTF 选手，这里都有属于你的位置。与志同道合的伙伴一起，守护数字世界的安全。';
  const email = settings?.contact_email ?? 'csa@syuct.edu.cn';
  const github = settings?.contact_github ?? 'github.com/syuct-csa';
  const address = settings?.contact_address ?? '沈阳化工大学 信息工程学院';

  return (
    <section
      ref={sectionRef}
      id="join"
      className="relative py-32 md:py-48 flex items-center"
      style={{ zIndex: 2, minHeight: '80vh' }}
    >
      <div className="absolute inset-0 z-0">
        <img
          src="/images/digital-fortress.jpg"
          alt=""
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050A14] via-[#050A14]/90 to-[#050A14]" />
      </div>

      <div className="section-container relative z-10 text-center">
        <div
          className={`flex items-center justify-center gap-3 mb-8 transition-all duration-700 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
          }`}
        >
          <span className="w-8 h-[1px] bg-[#00E5FF]" />
          <span className="font-mono-code text-xs tracking-[0.3em] text-[#00E5FF]">
            JOIN_US
          </span>
          <span className="w-8 h-[1px] bg-[#00E5FF]" />
        </div>

        <h2
          className={`font-display font-bold text-white leading-tight mb-8 transition-all duration-700 delay-100 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
          style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)' }}
        >
          {title.includes('，') ? (
            <>
              {title.split('，')[0]}
              <br />
              <span className="text-[#00E5FF]">{title.split('，')[1]}</span>
            </>
          ) : (
            <>
              {title}
              <br />
              <span className="text-[#00E5FF]">加入我们</span>
            </>
          )}
        </h2>

        <p
          className={`text-[rgba(255,255,255,0.6)] text-base md:text-lg max-w-2xl mx-auto leading-relaxed mb-12 transition-all duration-700 delay-200 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {desc}
        </p>

        <div
          className={`flex flex-col sm:flex-row gap-4 justify-center mb-20 transition-all duration-700 delay-300 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <a
            href={`mailto:${email}`}
            className="group relative inline-flex items-center justify-center gap-2 px-10 py-4 font-display font-semibold text-sm tracking-wider text-[#050A14] bg-[#00E5FF] rounded-sm overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(0,229,255,0.4)]"
          >
            <Mail className="w-4 h-4 relative z-10" />
            <span className="relative z-10">发送申请邮件</span>
            <ArrowRight className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
            <span className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          </a>
          <a
            href={`https://${github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-10 py-4 font-display font-semibold text-sm tracking-wider text-[#00E5FF] border border-[rgba(0,229,255,0.3)] rounded-sm transition-all duration-300 hover:border-[#00E5FF] hover:bg-[rgba(0,229,255,0.05)]"
          >
            <Github className="w-4 h-4" />
            <span>GitHub 组织</span>
            <ExternalLink className="w-3 h-3 opacity-50" />
          </a>
        </div>

        <div
          className={`flex flex-col md:flex-row items-center justify-center gap-8 text-sm text-[rgba(255,255,255,0.5)] transition-all duration-700 delay-500 ${
            visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          <div className="flex items-center gap-2">
            <Mail className="w-4 h-4 text-[#00E5FF]" />
            <span className="font-mono-code">{email}</span>
          </div>
          <div className="hidden md:block w-[1px] h-4 bg-[rgba(255,255,255,0.2)]" />
          <div className="flex items-center gap-2">
            <Github className="w-4 h-4 text-[#00E5FF]" />
            <span className="font-mono-code">{github}</span>
          </div>
          <div className="hidden md:block w-[1px] h-4 bg-[rgba(255,255,255,0.2)]" />
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#00E5FF]" />
            <span>{address}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
