import { useState } from 'react';
import { trpc } from '@/providers/trpc';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Loader2, Save, RotateCcw } from 'lucide-react';

const settingGroups = [
  {
    title: 'Hero 区域',
    keys: [
      { key: 'hero_title_line1', label: '主标题第一行', placeholder: '守护网络疆域' },
      { key: 'hero_title_line2', label: '主标题第二行', placeholder: '构筑安全防线' },
      { key: 'hero_slogan', label: '标语', placeholder: '沈阳化工大学网络安全协会...' },
      { key: 'hero_subtitle', label: '副标题', placeholder: 'EST. 2018 // SYUCT CSA' },
    ],
  },
  {
    title: '关于协会',
    keys: [
      { key: 'about_title', label: '板块标题', placeholder: '关于协会' },
      { key: 'about_description', label: '协会描述', placeholder: '协会简介...', multiline: true },
    ],
  },
  {
    title: '培训与技术栈',
    keys: [
      { key: 'training_title', label: '培训板块标题', placeholder: '实战演练：以攻促防' },
      { key: 'training_subtitle', label: '培训副标题', placeholder: '副标题...' },
      { key: 'techstack_title', label: '技术栈标题', placeholder: '前沿技术栈' },
      { key: 'techstack_subtitle', label: '技术栈副标题', placeholder: '副标题...' },
    ],
  },
  {
    title: '成员与加入',
    keys: [
      { key: 'members_title', label: '成员板块标题', placeholder: '核心极客' },
      { key: 'members_subtitle', label: '成员副标题', placeholder: '副标题...' },
      { key: 'join_title', label: '加入标题', placeholder: '下一个席位，虚位以待' },
      { key: 'join_description', label: '加入描述', placeholder: '描述...', multiline: true },
    ],
  },
  {
    title: '统计数据',
    keys: [
      { key: 'stat_members', label: '成员数量', placeholder: '50+' },
      { key: 'stat_shares', label: '技术分享', placeholder: '30+' },
      { key: 'stat_awards', label: '赛事获奖', placeholder: '20+' },
      { key: 'stat_years', label: '技术沉淀年数', placeholder: '6' },
    ],
  },
  {
    title: '联系方式',
    keys: [
      { key: 'contact_email', label: '联系邮箱', placeholder: 'csa@syuct.edu.cn' },
      { key: 'contact_github', label: 'GitHub', placeholder: 'github.com/syuct-csa' },
      { key: 'contact_address', label: '地址', placeholder: '沈阳化工大学 信息工程学院' },
    ],
  },
];

export default function SettingsPage() {
  const utils = trpc.useUtils();
  const { data: settings, isLoading } = trpc.site.list.useQuery();
  const updateMutation = trpc.site.update.useMutation({
    onSuccess: () => utils.site.list.invalidate(),
  });
  const updateManyMutation = trpc.site.updateMany.useMutation({
    onSuccess: () => utils.site.list.invalidate(),
  });

  const [formValues, setFormValues] = useState<Record<string, string>>({});
  const [savingAll, setSavingAll] = useState(false);

  if (isLoading) {
    return (
      <div className="flex justify-center py-20">
        <Loader2 className="w-8 h-8 text-[#00E5FF] animate-spin" />
      </div>
    );
  }

  const currentValues = { ...settings, ...formValues };

  function handleChange(key: string, value: string) {
    setFormValues((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSave(key: string) {
    const value = currentValues[key];
    if (value === undefined) return;
    await updateMutation.mutateAsync({ key, value: value ?? '' });
  }

  async function handleSaveAll() {
    setSavingAll(true);
    try {
      const toSave: Record<string, string | null> = {};
      settingGroups.forEach((g) => {
        g.keys.forEach(({ key }) => {
          toSave[key] = currentValues[key] ?? '';
        });
      });
      await updateManyMutation.mutateAsync(toSave);
      setFormValues({});
    } finally {
      setSavingAll(false);
    }
  }

  function handleReset() {
    setFormValues({});
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h1 className="font-display font-bold text-2xl text-white">网站设置</h1>
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleReset}
            className="border-[rgba(255,255,255,0.15)] text-[rgba(255,255,255,0.6)] hover:text-white hover:border-[rgba(255,255,255,0.3)] bg-transparent text-xs"
          >
            <RotateCcw className="w-3 h-3 mr-1" />
            重置
          </Button>
          <Button
            size="sm"
            onClick={handleSaveAll}
            disabled={savingAll || Object.keys(formValues).length === 0}
            className="bg-[#00E5FF] text-[#050A14] hover:bg-[#00E5FF]/80 text-xs font-semibold"
          >
            {savingAll ? (
              <Loader2 className="w-3 h-3 mr-1 animate-spin" />
            ) : (
              <Save className="w-3 h-3 mr-1" />
            )}
            保存全部更改
          </Button>
        </div>
      </div>
      <p className="text-sm text-[rgba(255,255,255,0.5)] mb-8 font-mono-code">
        SETTINGS // 管理前台展示的所有文案与数据
      </p>

      <div className="space-y-6">
        {settingGroups.map((group) => (
          <div key={group.title} className="glass-card rounded-lg p-6">
            <h2 className="font-display font-semibold text-white mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#00E5FF] rounded-full" />
              {group.title}
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {group.keys.map(({ key, label, placeholder, multiline }) => (
                <div key={key} className="space-y-2">
                  <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono-code">
                    {label}
                    <span className="text-[rgba(255,255,255,0.2)] ml-1">{key}</span>
                  </label>
                  <div className="flex gap-2">
                    {multiline ? (
                      <textarea
                        value={currentValues[key] ?? ''}
                        onChange={(e) => handleChange(key, e.target.value)}
                        placeholder={placeholder}
                        rows={3}
                        className="flex-1 px-3 py-2 rounded-md bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-sm text-white placeholder:text-[rgba(255,255,255,0.25)] focus:outline-none focus:border-[#00E5FF] transition-colors resize-none"
                      />
                    ) : (
                      <Input
                        value={currentValues[key] ?? ''}
                        onChange={(e) => handleChange(key, e.target.value)}
                        placeholder={placeholder}
                        className="flex-1 bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm placeholder:text-[rgba(255,255,255,0.25)] focus:border-[#00E5FF]"
                      />
                    )}
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleSave(key)}
                      disabled={updateMutation.isPending}
                      className="border-[rgba(0,229,255,0.3)] text-[#00E5FF] hover:bg-[rgba(0,229,255,0.1)] bg-transparent flex-shrink-0"
                    >
                      {updateMutation.isPending ? (
                        <Loader2 className="w-3 h-3 animate-spin" />
                      ) : (
                        <Save className="w-3 h-3" />
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
