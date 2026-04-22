import { useEffect, useRef, useState } from 'react';
import { Github, Mail, Award, ShieldCheck, Loader2 } from 'lucide-react';
import { trpc } from '@/providers/trpc';

export default function MembersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const { data: members, isLoading } = trpc.member.list.useQuery();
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
      id="members"
      className="relative py-32 md:py-48 overflow-hidden"
      style={{ zIndex: 2 }}
    >
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hackathon.jpg"
          alt=""
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050A14] via-[#050A14]/80 to-[#050A14]" />
      </div>

      <div className="section-container relative z-10">
        <div className="mb-20 text-center">
          <div
            className={`flex items-center justify-center gap-3 mb-6 transition-all duration-700 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-6'
            }`}
          >
            <span className="w-8 h-[1px] bg-[#00E5FF]" />
            <span className="font-mono-code text-xs tracking-[0.3em] text-[#00E5FF]">
              CORE_MEMBERS
            </span>
            <span className="w-8 h-[1px] bg-[#00E5FF]" />
          </div>
          <h2
            className={`font-display font-bold text-white leading-tight mb-6 transition-all duration-700 delay-100 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
            style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}
          >
            {settings?.members_title ? (
              <>
                {settings.members_title.split('极客')[0]}
                <span className="text-[#F5A623]">极客</span>
              </>
            ) : (
              '核心极客'
            )}
          </h2>
          <p
            className={`text-[rgba(255,255,255,0.6)] text-base md:text-lg max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-200 ${
              visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            {settings?.members_subtitle ?? '一群热爱技术、痴迷安全的年轻人，用代码与热爱构筑协会的每一砖每一瓦'}
          </p>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="w-8 h-8 text-[#00E5FF] animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {members?.map((member, i) => (
              <div
                key={member.handle}
                className={`glass-card rounded-lg p-8 group transition-all duration-500 hover:scale-[1.02] ${
                  visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: visible ? `${300 + i * 100}ms` : '0ms' }}
              >
                <div className="flex items-center gap-4 mb-5">
                  <div
                    className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 font-display font-bold text-lg transition-transform duration-300 group-hover:scale-110"
                    style={{
                      backgroundColor: `${member.color}15`,
                      color: member.color,
                      border: `1px solid ${member.color}30`,
                    }}
                  >
                    {member.name[0]}
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-white">
                      {member.name}
                    </h3>
                    <div className="flex items-center gap-2">
                      <span
                        className="font-mono-code text-[10px]"
                        style={{ color: member.color }}
                      >
                        @{member.handle}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-4 h-4 text-[rgba(255,255,255,0.4)]" />
                  <span className="text-xs text-[rgba(255,255,255,0.6)]">{member.role}</span>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-4 h-4 text-[rgba(255,255,255,0.4)]" />
                  <span className="text-xs text-[rgba(255,255,255,0.6)] font-mono-code">
                    {member.specialty}
                  </span>
                </div>

                <p className="text-sm text-[rgba(255,255,255,0.5)] leading-relaxed mb-5">
                  {member.description}
                </p>

                <div className="flex gap-3">
                  {member.githubUrl && (
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-md bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[rgba(255,255,255,0.4)] hover:text-[#00E5FF] hover:bg-[rgba(0,229,255,0.1)] transition-all duration-300"
                      aria-label="GitHub"
                    >
                      <Github className="w-4 h-4" />
                    </a>
                  )}
                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="w-8 h-8 rounded-md bg-[rgba(255,255,255,0.05)] flex items-center justify-center text-[rgba(255,255,255,0.4)] hover:text-[#00E5FF] hover:bg-[rgba(0,229,255,0.1)] transition-all duration-300"
                      aria-label="Email"
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
