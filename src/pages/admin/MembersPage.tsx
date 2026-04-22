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
  Users,
} from 'lucide-react';

type MemberForm = {
  name: string;
  handle: string;
  role: string;
  specialty: string;
  description: string;
  color: string;
  email: string;
  githubUrl: string;
  sortOrder: number;
};

const emptyForm: MemberForm = {
  name: '',
  handle: '',
  role: '',
  specialty: '',
  description: '',
  color: '#00E5FF',
  email: '',
  githubUrl: '',
  sortOrder: 0,
};

export default function MembersPage() {
  const utils = trpc.useUtils();
  const { data: members, isLoading } = trpc.member.list.useQuery();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<MemberForm>(emptyForm);

  const createMutation = trpc.member.create.useMutation({
    onSuccess: () => {
      utils.member.list.invalidate();
      setDialogOpen(false);
      setForm(emptyForm);
    },
  });
  const updateMutation = trpc.member.update.useMutation({
    onSuccess: () => {
      utils.member.list.invalidate();
      setDialogOpen(false);
      setEditingId(null);
      setForm(emptyForm);
    },
  });
  const deleteMutation = trpc.member.delete.useMutation({
    onSuccess: () => utils.member.list.invalidate(),
  });

  function openCreate() {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  }

  function openEdit(m: NonNullable<typeof members>[0]) {
    setEditingId(m.id);
    setForm({
      name: m.name,
      handle: m.handle,
      role: m.role,
      specialty: m.specialty,
      description: m.description ?? '',
      color: m.color,
      email: m.email ?? '',
      githubUrl: m.githubUrl ?? '',
      sortOrder: m.sortOrder,
    });
    setDialogOpen(true);
  }

  async function handleSubmit() {
    if (editingId !== null) {
      await updateMutation.mutateAsync({ id: editingId, ...form });
    } else {
      await createMutation.mutateAsync(form);
    }
  }

  const isPending = createMutation.isPending || updateMutation.isPending;

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h1 className="font-display font-bold text-2xl text-white">核心成员管理</h1>
        <Button
          size="sm"
          onClick={openCreate}
          className="bg-[#00E5FF] text-[#050A14] hover:bg-[#00E5FF]/80 text-xs font-semibold"
        >
          <Plus className="w-4 h-4 mr-1" />
          新增成员
        </Button>
      </div>
      <p className="text-sm text-[rgba(255,255,255,0.5)] mb-8 font-mono-code">
        MEMBERS // 管理协会核心成员信息
      </p>

      {isLoading ? (
        <div className="flex justify-center py-20">
          <Loader2 className="w-8 h-8 text-[#00E5FF] animate-spin" />
        </div>
      ) : (
        <div className="glass-card rounded-lg overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 gap-4 px-5 py-3 border-b border-[rgba(255,255,255,0.08)] text-[10px] font-mono-code text-[rgba(255,255,255,0.4)] tracking-wider uppercase">
            <div className="col-span-3">成员</div>
            <div className="col-span-2">角色</div>
            <div className="col-span-3">专长</div>
            <div className="col-span-1">排序</div>
            <div className="col-span-1">状态</div>
            <div className="col-span-2 text-right">操作</div>
          </div>

          {/* Table Rows */}
          {members?.map((m) => (
            <div
              key={m.id}
              className="grid grid-cols-12 gap-4 px-5 py-4 border-b border-[rgba(255,255,255,0.05)] hover:bg-[rgba(255,255,255,0.02)] transition-colors items-center"
            >
              <div className="col-span-3 flex items-center gap-3 min-w-0">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center font-display text-xs flex-shrink-0"
                  style={{ backgroundColor: `${m.color}15`, color: m.color, border: `1px solid ${m.color}30` }}
                >
                  {m.name[0]}
                </div>
                <div className="min-w-0">
                  <p className="text-sm text-white truncate">{m.name}</p>
                  <p className="text-[10px] text-[rgba(255,255,255,0.4)] font-mono-code truncate">
                    @{m.handle}
                  </p>
                </div>
              </div>
              <div className="col-span-2">
                <span className="text-xs text-[rgba(255,255,255,0.7)]">{m.role}</span>
              </div>
              <div className="col-span-3">
                <span className="text-xs text-[rgba(255,255,255,0.5)] truncate block">{m.specialty}</span>
              </div>
              <div className="col-span-1">
                <span className="font-mono-code text-xs text-[#00E5FF]">{m.sortOrder}</span>
              </div>
              <div className="col-span-1">
                <span
                  className={`inline-flex items-center gap-1 text-[10px] font-mono-code px-2 py-0.5 rounded-full ${
                    m.isActive === 'yes'
                      ? 'bg-emerald-500/10 text-emerald-400'
                      : 'bg-red-500/10 text-red-400'
                  }`}
                >
                  <span className={`w-1.5 h-1.5 rounded-full ${m.isActive === 'yes' ? 'bg-emerald-400' : 'bg-red-400'}`} />
                  {m.isActive === 'yes' ? '启用' : '停用'}
                </span>
              </div>
              <div className="col-span-2 flex justify-end gap-1">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => openEdit(m)}
                  className="h-8 w-8 p-0 text-[rgba(255,255,255,0.5)] hover:text-[#00E5FF] hover:bg-[rgba(0,229,255,0.1)]"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    if (confirm(`确认删除成员 "${m.name}"?`)) {
                      deleteMutation.mutate({ id: m.id });
                    }
                  }}
                  className="h-8 w-8 p-0 text-[rgba(255,255,255,0.5)] hover:text-red-400 hover:bg-[rgba(255,0,0,0.1)]"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </div>
          ))}

          {members?.length === 0 && (
            <div className="py-16 text-center">
              <Users className="w-10 h-10 text-[rgba(255,255,255,0.15)] mx-auto mb-3" />
              <p className="text-sm text-[rgba(255,255,255,0.4)]">暂无成员数据</p>
            </div>
          )}
        </div>
      )}

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="glass-card border-[rgba(0,229,255,0.2)] text-white max-w-lg max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display text-lg">
              {editingId !== null ? '编辑成员' : '新增成员'}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-2">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono-code">姓名 *</label>
                <Input
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono-code">Handle *</label>
                <Input
                  value={form.handle}
                  onChange={(e) => setForm({ ...form, handle: e.target.value })}
                  className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono-code">角色 *</label>
                <Input
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono-code">专长 *</label>
                <Input
                  value={form.specialty}
                  onChange={(e) => setForm({ ...form, specialty: e.target.value })}
                  className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm"
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono-code">描述</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows={3}
                className="w-full px-3 py-2 rounded-md bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] text-sm text-white focus:outline-none focus:border-[#00E5FF] transition-colors resize-none"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono-code">主题色</label>
                <div className="flex gap-2">
                  <Input
                    type="color"
                    value={form.color}
                    onChange={(e) => setForm({ ...form, color: e.target.value })}
                    className="w-10 h-9 p-1 bg-transparent border-[rgba(255,255,255,0.1)]"
                  />
                  <Input
                    value={form.color}
                    onChange={(e) => setForm({ ...form, color: e.target.value })}
                    className="flex-1 bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono-code">排序</label>
                <Input
                  type="number"
                  value={form.sortOrder}
                  onChange={(e) => setForm({ ...form, sortOrder: Number(e.target.value) })}
                  className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono-code">邮箱</label>
                <Input
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-xs text-[rgba(255,255,255,0.5)] font-mono_code">GitHub</label>
                <Input
                  value={form.githubUrl}
                  onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                  className="bg-[rgba(255,255,255,0.05)] border-[rgba(255,255,255,0.1)] text-white text-sm"
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setDialogOpen(false)}
                className="border-[rgba(255,255,255,0.15)] text-white hover:bg-[rgba(255,255,255,0.05)] bg-transparent"
              >
                <X className="w-3.5 h-3.5 mr-1" />
                取消
              </Button>
              <Button
                size="sm"
                onClick={handleSubmit}
                disabled={isPending || !form.name || !form.handle || !form.role || !form.specialty}
                className="bg-[#00E5FF] text-[#050A14] hover:bg-[#00E5FF]/80 font-semibold"
              >
                {isPending ? <Loader2 className="w-3.5 h-3.5 animate-spin mr-1" /> : null}
                {editingId !== null ? '保存修改' : '创建成员'}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
