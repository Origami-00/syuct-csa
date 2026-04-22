import { useState } from 'react';
import { trpc } from '@/providers/trpc';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Loader2,
  Plus,
  Pencil,
  Trash2,
  X,
  Trophy,
} from 'lucide-react';

type FormData = {
  title: string;
  description: string;
  eventType: 'ctf' | 'training' | 'workshop' | 'seminar' | 'other';
  eventDate: string;
  location: string;
  result: string;
  imageUrl: string;
  tags: string;
};

const emptyForm: FormData = {
  title: '',
  description: '',
  eventType: 'other',
  eventDate: '',
  location: '',
  result: '',
  imageUrl: '',
  tags: '',
};

const typeLabels: Record<string, string> = {
  ctf: 'CTF 竞赛',
  training: '培训',
  workshop: '工作坊',
  seminar: '沙龙',
  other: '其他',
};

const typeColors: Record<string, string> = {
  ctf: '#00E5FF',
  training: '#F5A623',
  workshop: '#00E5FF',
  seminar: '#F5A623',
  other: 'rgba(255,255,255,0.4)',
};

export default function EventsPage() {
  const utils = trpc.useUtils();
  const { data: items, isLoading } = trpc.event.list.useQuery();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);

  const createMutation = trpc.event.create.useMutation({
    onSuccess: () => { utils.event.list.invalidate(); setDialogOpen(false); setForm(emptyForm); },
  });
  const updateMutation = trpc.event.update.useMutation({
    onSuccess: () => { utils.event.list.invalidate(); setDialogOpen(false); setEditingId(null); setForm(emptyForm); },
  });
  const deleteMutation = trpc.event.delete.useMutation({
    onSuccess: () => utils.event.list.invalidate(),
  });

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  }

  function openEdit(item: NonNullable<typeof items>[0]) {
    setEditingId(item.id);
    setForm({
      title: item.title,
      description: item.description ?? '',
      eventType: item.eventType as FormData['eventType'],
      eventDate: item.eventDate ? new Date(item.eventDate).toISOString().slice(0, 16) : '',
      location: item.location ?? '',
      result: item.result ?? '',
      imageUrl: item.imageUrl ?? '',
      tags: Array.isArray(item.tags) ? item.tags.join(', ') : '',
    });
    setDialogOpen(true);
  }

  async function handleSubmit() {
    const payload = {
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
    };
    if (editingId !== null) {
      await updateMutation.mutateAsync({ id: editingId, ...payload });
    } else {
      await createMutation.mutateAsync(payload);
    }
  }

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h1 className="font-display font-bold text-2xl text-white">赛事活动管理</h1>
        <Button
          size="sm"
          onClick={openCreate}
          className="bg-[#00E5FF] text-[#050A14] hover:bg-[#00E5FF]/80 text-xs font-semibold"
        >
          <Plus className="w-4 h-4 mr-1" />
          新增活动
        </Button>
      </div>
      <p className="text-sm text-[rgba(255,255,255,0.5)] mb-8 font-mono_code">
        EVENTS // 管理赛事、培训与活动记录
      </p>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 text-[#00E5FF] animate-spin" />
        </div>
      ) : (
        <div className="glass-card rounded-lg overflow-hidden">
          <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-[rgba(255,255,255,0.08)] text-[10px] font-mono-code text-[rgba(255,255,255,0.4)] tracking-wider uppercase">
            <div className="col-span-4">活动名称</div>
            <div className="col-span-2">类型</div>
            <div className="col-span-2">日期</div>
            <div className="col-span-1">状态</div>
            <div className="col-span-3 text-right">操作</div>
          </div>
          {items?.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-12 gap-4 px-5 py-4 border-b border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.02)] transition-colors items-center"
            >
              <div className="col-span-4 min-w-0">
                <p className="text-sm text-white truncate">{item.title}</p>
                {item.result && (
                  <p className="text-[10px] text-[#F5A623] font-mono-code">{item.result}</p>
                )}
              </div>
              <div className="col-span-2">
                <span
                  className="inline-flex items-center gap-1.5 text-xs font-mono-code"
                  style={{ color: typeColors[item.eventType] ?? 'rgba(255,255,255,0.5)' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: typeColors[item.eventType] }} />
                  {typeLabels[item.eventType] ?? item.eventType}
                </span>
              </div>
              <div className="col-span-2">
                <span className="text-xs text-[rgba(255,255,255,0.5)] font-mono-code">
                  {item.eventDate ? new Date(item.eventDate).toLocaleDateString('zh-CN') : '未设置'}
                </span>
              </div>
              <div className="col-span-1">
                <span className={`inline-flex items-center gap-1 text-[10px] font-mono-code px-2 py-0.5 rounded-full ${item.isActive === 'yes' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${item.isActive === 'yes' ? 'bg-emerald-400' : 'bg-red-400'}`} />
                  {item.isActive === 'yes' ? '启用' : '停用'}
                </span>
              </div>
              <div className="col-span-3 flex justify-end gap-1">
                <Button size="sm" variant="ghost" onClick={() => openEdit(item)} className="h-8 w-8 p-0 text-[rgba(255,255,255,0.5)] hover:text-[#00E5FF] hover:bg-[rgba(0,229,255,0.1)]">
                  <Pencil className="w-3.5 h-3.5" />
                </Button>
                <Button size="sm" variant="ghost" onClick={() => { if (confirm(`确认删除 "${item.title}"?`)) deleteMutation.mutate({ id: item.id }); }} className="h-8 w-8 p-0 text-[rgba(255,255,255,0.5)] hover:text-red-400 hover:bg-[rgba(255,0,0,0.1)]">
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))}
          {items?.length === 0 && (
            <div className="py-16 text-center">
              <Trophy className="w-10 h-10 text-[rgba(255,255,255,0.15)] mx-auto mb-3" />
              <p className="text-sm text-[rgba(255,255,255,0.4)]">暂无数据</p>
            </div>
          )}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="glass-card border-[rgba(0,229,255,0.2)] text-white max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-lg">{editingId !== null ? '编辑活动' : '新增活动'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono_code">标题 *</label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono_code">描述</label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-3 py-2 rounded-md bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-sm text-white focus:outline-none focus:border-[#00E5FF] transition-colors resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono_code">类型</label>
                <select value={form.eventType} onChange={(e) => setForm({ ...form, eventType: e.target.value as FormData['eventType'] })} className="w-full h-9 px-3 rounded-md bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-sm text-white focus:outline-none focus:border-[#00E5FF]">
                  {Object.entries(typeLabels).map(([k, v]) => <option key={k} value={k} className="bg-[#0a111f]">{v}</option>)}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono_code">活动日期</label>
                <Input type="datetime-local" value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm [color-scheme:dark]" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono_code">地点</label>
                <Input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono_code">成绩/结果</label>
                <Input value={form.result} onChange={(e) => setForm({ ...form, result: e.target.value })} placeholder="一等奖 / 全国八强" className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm" />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono_code">图片 URL</label>
              <Input value={form.imageUrl} onChange={(e) => setForm({ ...form, imageUrl: e.target.value })} placeholder="https://..." className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono_code">标签（逗号分隔）</label>
              <Input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="国赛, CTF, 获奖" className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm" />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button variant="outline" size="sm" onClick={() => setDialogOpen(false)} className="border-[rgba(255,255,255,0.15)] text-white hover:bg-[rgba(255,255,255,0.05)] bg-transparent">
                <X className="w-3.5 h-3.5 mr-1" /> 取消
              </Button>
              <Button size="sm" onClick={handleSubmit} disabled={isPending || !form.title} className="bg-[#00E5FF] text-[#050A14] hover:bg-[#00E5FF]/80 font-semibold">
                {isPending && <Loader2 className="w-3.5 h-3.5 animate-spin mr-1" />}
                {editingId !== null ? '保存' : '创建'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
