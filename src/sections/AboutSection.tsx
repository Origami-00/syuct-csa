import { useEffect, useRef, useState } from 'react';
import { Terminal, Target, Users, Zap, Loader2 } from 'lucide-react';
import { trpc } from '@/providers/trpc';

const features = [
  { icon: Terminal, title: '技术深耕', desc: 'Web 安全、逆向工程、密码学、二进制漏洞挖掘，覆盖网络安全全技术栈。' },
  { icon: Target, title: '实战演练', desc: '定期组织渗透测试、漏洞挖掘与应急响应模拟，以真实场景锤炼技术。' },
  { icon: Users, title: '团队协作', desc: '多支 CTF 战队参与国内外赛事，培养攻防协作与战术配合能力。' },
  { icon: Zap, title: '前沿追踪', desc: '紧跟 APT 攻击趋势、零日漏洞与新型安全威胁，保持技术敏锐度。' },
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const { data: settings, isLoading } = trpc.site.list.useQuery();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const stats = [
    { num: settings?.stat_members ?? '50+', label: '活跃成员' },
    { num: settings?.stat_shares ?? '30+', label: '技术分享' },
    { num: settings?.stat_awards ?? '20+', label: '赛事获奖' },
    { num: settings?.stat_years ?? '6', label: '年技术沉淀' },
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative py-32 md:py-48"
      style={{ zIndex: 2 }}
    >
      <div className="section-container">
        <div className="mb-20">
          <div
            className={`flex items-center gap-3 mb-6 transition-all duration-700 ${
              visible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'
            }`}
          >
            <span className="w-12 h-[1px] bg-[#00E5FF]" />
            <span className="font-mono-code text-xs tracking-[0.3em] text-[#00E5FF]">
              ABOUT_US
            </span>
          </div>
          <h2
            className={`font-display font-bold text-white leading-tight mb-6 transition-all duration-700 delay-100 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            {settings?.about_title ?? '关于协会'}
          </h2>
          <p
            className={`text-[rgba(255,255,255,0.6)] text-base md:text-lg max-w-3xl leading-relaxed transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {settings?.about_description ?? '沈阳化工大学网络安全协会（SYUCT CSA）成立于 2018 年，是校内最具技术深度与实践活力的学生社团之一。协会致力于培养网络安全领域的专业人才，通过技术培训、CTF 竞赛与实战演练，打造一支攻防兼备的技术战队。'}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.title}
                className={`glass-card rounded-lg p-6 group hover:border-[rgba(0,229,255,0.25)] transition-all duration-500 ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                }`}
                style={{ transitionDelay: visible ? `${300 + i * 100}ms` : '0ms' }}
              >
                <div className="w-12 h-12 rounded-md bg-[rgba(0,229,255,0.08)] flex items-center justify-center mb-4 group-hover:bg-[rgba(0,229,255,0.15)] transition-colors duration-300">
                  <Icon className="w-6 h-6 text-[#00E5FF]" />
                </div>
                <h3 className="font-display font-semibold text-lg text-white mb-2">
                  {feat.title}
                </h3>
                <p className="text-sm text-[rgba(255,255,255,0.5)] leading-relaxed">
                  {feat.desc}
                </p>
              </div>
            );
          })}
        </div>

        {isLoading ? (
          <div className="flex justify-center mt-20">
            <Loader2 className="w-6 h-6 text-[#00E5FF] animate-spin" />
          </div>
        ) : (
          <div
            className={`mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 transition-all duration-700 delay-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="font-display font-bold text-3xl md:text-4xl text-gradient-cyan mb-1">
                  {stat.num}
                </div>
                <div className="text-xs text-[rgba(255,255,255,0.5)] tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
