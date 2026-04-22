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
  Layers,
} from 'lucide-react';

type FormData = {
  title: string;
  description: string;
  icon: string;
  color: string;
  tags: string;
  sortOrder: number;
};

const emptyForm: FormData = {
  title: '',
  description: '',
  icon: 'Flag',
  color: '#00E5FF',
  tags: '',
  sortOrder: 0,
};

const iconOptions = ['Flag', 'Code', 'Lock', 'Globe', 'Trophy', 'BookOpen', 'Server', 'Shield', 'Zap', 'Target'];

export default function TrainingPage() {
  const utils = trpc.useUtils();
  const { data: items, isLoading } = trpc.training.list.useQuery();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<FormData>(emptyForm);

  const createMutation = trpc.training.create.useMutation({
    onSuccess: () => { utils.training.list.invalidate(); setDialogOpen(false); setForm(emptyForm); },
  });
  const updateMutation = trpc.training.update.useMutation({
    onSuccess: () => { utils.training.list.invalidate(); setDialogOpen(false); setEditingId(null); setForm(emptyForm); },
  });
  const deleteMutation = trpc.training.delete.useMutation({
    onSuccess: () => utils.training.list.invalidate(),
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
      icon: item.icon,
      color: item.color,
      tags: Array.isArray(item.tags) ? item.tags.join(', ') : '',
      sortOrder: item.sortOrder,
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
        <h1 className="font-display font-bold text-2xl text-white">培训方向管理</h1>
        <Button
          size="sm"
          onClick={openCreate}
          className="bg-[#00E5FF] text-[#050A14] hover:bg-[#00E5FF]/80 text-xs font-semibold"
        >
          <Plus className="w-4 h-4 mr-1" />
          新增方向
        </Button>
      </div>
      <p className="text-sm text-[rgba(255,255,255,0.5)] mb-8 font-mono_code">
        TRAINING // 管理培训方向与技术分类
      </p>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 text-[#00E5FF] animate-spin" />
        </div>
      ) : (
        <div className="glass-card rounded-lg overflow-hidden">
          <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-[rgba(255,255,255,0.08)] text-[10px] font-mono-code text-[rgba(255,255,255,0.4)] tracking-wider uppercase">
            <div className="col-span-3">方向名称</div>
            <div className="col-span-4">描述</div>
            <div className="col-span-1">图标</div>
            <div className="col-span-1">排序</div>
            <div className="col-span-1">状态</div>
            <div className="col-span-2 text-right">操作</div>
          </div>
          {items?.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-12 gap-4 px-5 py-4 border-b border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.02)] transition-colors items-center"
            >
              <div className="col-span-3 flex items-center gap-2 min-w-0">
                <div
                  className="w-6 h-6 rounded flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: `${item.color}15` }}
                >
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                </div>
                <span className="text-sm text-white truncate">{item.title}</span>
              </div>
              <div className="col-span-4">
                <span className="text-xs text-[rgba(255,255,255,0.5)] truncate block">{item.description}</span>
              </div>
              <div className="col-span-1">
                <span className="font-mono-code text-xs text-[#00E5FF]">{item.icon}</span>
              </div>
              <div className="col-span-1">
                <span className="font-mono-code text-xs text-[rgba(255,255,255,0.5)]">{item.sortOrder}</span>
              </div>
              <div className="col-span-1">
                <span className={`inline-flex items-center gap-1 text-[10px] font-mono-code px-2 py-0.5 rounded-full ${item.isActive === 'yes' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${item.isActive === 'yes' ? 'bg-emerald-400' : 'bg-red-400'}`} />
                  {item.isActive === 'yes' ? '启用' : '停用'}
                </span>
              </div>
              <div className="col-span-2 flex justify-end gap-1">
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
              <Layers className="w-10 h-10 text-[rgba(255,255,255,0.15)] mx-auto mb-3" />
              <p className="text-sm text-[rgba(255,255,255,0.4)]">暂无数据</p>
            </div>
          )}
        </div>
      )}

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="glass-card border-[rgba(0,229,255,0.2)] text-white max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display text-lg">{editingId !== null ? '编辑方向' : '新增方向'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="space-y-1.5">
              <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono-code">标题 *</label>
              <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm" />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono_code">描述</label>
              <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={3} className="w-full px-3 py-2 rounded-md bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-sm text-white focus:outline-none focus:border-[#00E5FF] transition-colors resize-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono_code">图标</label>
                <select
                  value={form.icon}
                  onChange={(e) => setForm({ ...form, icon: e.target.value })}
                  className="w-full h-9 px-3 rounded-md bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-sm text-white focus:outline-none focus:border-[#00E5FF]"
                >
                  {iconOptions.map((i) => (
                    <option key={i} value={i} className="bg-[#0a111f]">{i}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono_code">主题色</label>
                <div className="flex gap-2">
                  <input type="color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} className="w-10 h-9 rounded bg-transparent border border-[rgba(255,255,255,0.1)]" />
                  <Input value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} className="flex-1 bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm" />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono_code">标签（逗号分隔）</label>
                <Input value={form.tags} onChange={(e) => setForm({ ...form, tags: e.target.value })} placeholder="tag1, tag2" className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm" />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono_code">排序</label>
                <Input type="number" value={form.sortOrder} onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })} className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm" />
              </div>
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
