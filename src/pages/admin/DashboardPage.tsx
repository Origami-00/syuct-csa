import { useEffect, useState } from 'react';
import { trpc } from '@/providers/trpc';
import {
  Users,
  Layers,
  Code,
  Trophy,
  Settings,
  TrendingUp,
  Activity,
} from 'lucide-react';

function StatCard({
  title,
  value,
  icon: Icon,
  color,
  delay,
}: {
  title: string;
  value: string | number;
  icon: React.ComponentType<{ className?: string; style?: React.CSSProperties }>;
  color: string;
  delay: number;
}) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), delay);
    return () => clearTimeout(t);
  }, [delay]);

  return (
    <div
      className={`glass-card rounded-lg p-6 transition-all duration-500 hover:scale-[1.02] ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div
          className="w-10 h-10 rounded-lg flex items-center justify-center"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon className="w-5 h-5" style={{ color }} />
        </div>
        <Activity className="w-4 h-4 text-[rgba(255,255,255,0.2)]" />
      </div>
      <div className="font-display font-bold text-2xl text-white mb-1">{value}</div>
      <div className="text-xs text-[rgba(255,255,255,0.5)] tracking-wider">{title}</div>
    </div>
  );
}

export default function DashboardPage() {
  const { data: members } = trpc.member.list.useQuery();
  const { data: trainings } = trpc.training.list.useQuery();
  const { data: techStacks } = trpc.techStack.list.useQuery();
  const { data: events } = trpc.event.list.useQuery();
  const { data: settings } = trpc.site.list.useQuery();

  const stats = [
    { title: '核心成员', value: members?.length ?? 0, icon: Users, color: '#00E5FF' },
    { title: '培训方向', value: trainings?.length ?? 0, icon: Layers, color: '#F5A623' },
    { title: '技术栈', value: techStacks?.length ?? 0, icon: Code, color: '#00E5FF' },
    { title: '赛事活动', value: events?.length ?? 0, icon: Trophy, color: '#F5A623' },
    { title: '配置项', value: Object.keys(settings ?? {}).length, icon: Settings, color: '#00E5FF' },
    {
      title: '活跃年份',
      value: settings?.stat_years ?? '6',
      icon: TrendingUp,
      color: '#F5A623',
    },
  ];

  return (
    <div>
      <h1 className="font-display font-bold text-2xl text-white mb-2">管理概览</h1>
      <p className="text-sm text-[rgba(255,255,255,0.5)] mb-8 font-mono-code">
        DASHBOARD // 实时数据监控
      </p>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
        {stats.map((stat, i) => (
          <StatCard key={stat.title} {...stat} delay={i * 80} />
        ))}
      </div>

      {/* Recent Data */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Members */}
        <div className="glass-card rounded-lg p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-white">核心成员</h2>
            <span className="font-mono-code text-[10px] text-[#00E5FF]">MEMBERS</span>
          </div>
          <div className="space-y-3">
            {members?.slice(0, 5).map((m) => (
              <div key={m.id} className="flex items-center gap-3 py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center font-display text-xs flex-shrink-0"
                  style={{ backgroundColor: `${m.color}15`, color: m.color, border: `1px solid ${m.color}30` }}
                >
                  {m.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">{m.name}</p>
                  <p className="text-[10px] text-[rgba(255,255,255,0.4)] font-mono-code truncate">
                    {m.role} // {m.specialty}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Events */}
        <div className="glass-card rounded-lg p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display font-semibold text-white">赛事活动</h2>
            <span className="font-mono-code text-[10px] text-[#F5A623]">EVENTS</span>
          </div>
          <div className="space-y-3">
            {events?.slice(0, 5).map((e) => (
              <div key={e.id} className="flex items-center gap-3 py-2 border-b border-[rgba(255,255,255,0.05)] last:border-0">
                <div className="w-8 h-8 rounded-full bg-[rgba(245,166,35,0.1)] flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-4 h-4 text-[#F5A623]" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white truncate">{e.title}</p>
                  <p className="text-[10px] text-[rgba(255,255,255,0.4)] font-mono-code truncate">
                    {e.eventType.toUpperCase()} // {e.result ?? '进行中'}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Settings Preview */}
      <div className="glass-card rounded-lg p-6 mt-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-semibold text-white">关键配置</h2>
          <span className="font-mono-code text-[10px] text-[#00E5FF]">KEY_SETTINGS</span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { label: 'Hero 标题', value: `${settings?.hero_title_line1 ?? ''} ${settings?.hero_title_line2 ?? ''}` },
            { label: '联系邮箱', value: settings?.contact_email ?? '未设置' },
            { label: '成员数量', value: settings?.stat_members ?? '未设置' },
          ].map((item) => (
            <div key={item.label} className="p-3 rounded-md bg-[rgba(255,255,255,0.03)]">
              <p className="text-[10px] text-[rgba(255,255,255,0.4)] mb-1 font-mono-code">{item.label}</p>
              <p className="text-sm text-white truncate">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
