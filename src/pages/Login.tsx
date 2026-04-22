import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Shield, LogIn, UserPlus } from "lucide-react";
import { trpc } from "@/providers/trpc";
import { useNavigate } from "react-router";

export default function Login() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const utils = trpc.useUtils();

  const loginMutation = trpc.auth.login.useMutation({
    onSuccess: async (data) => {
      if (data.success) {
        await utils.invalidate();
        navigate("/admin");
      } else {
        setError(data.error || "登录失败");
      }
    },
    onError: () => setError("登录失败，请稍后重试"),
  });

  const registerMutation = trpc.auth.register.useMutation({
    onSuccess: (data) => {
      if (data.success) {
        setMode("login");
        setError("");
        setPassword("");
      } else {
        setError(data.error || "注册失败");
      }
    },
    onError: () => setError("注册失败，请稍后重试"),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (mode === "login") {
      loginMutation.mutate(
        { username, password },
        { onSettled: () => setLoading(false) },
      );
    } else {
      if (password.length < 6) {
        setError("密码至少需要6位");
        setLoading(false);
        return;
      }
      registerMutation.mutate(
        { username, password, name: name || undefined },
        { onSettled: () => setLoading(false) },
      );
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center relative"
      style={{ backgroundColor: "#050A14" }}
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,229,255,0.5) 1px, transparent 0)`,
          backgroundSize: "40px 40px",
        }}
      />

      <Card className="w-full max-w-sm glass-card border-[rgba(0,229,255,0.15)] relative z-10">
        <CardHeader className="text-center space-y-4">
          <div className="flex items-center justify-center gap-3">
            <Shield className="w-8 h-8 text-[#00E5FF]" />
            <div className="flex items-baseline gap-2">
              <span className="font-display text-xl font-bold tracking-wider text-white">
                SYUCT
              </span>
              <span className="font-mono-code text-xs text-[#00E5FF] tracking-widest opacity-70">
                CSA
              </span>
            </div>
          </div>
          <CardTitle className="text-lg font-display text-white/90">
            {mode === "login" ? "管理员登录" : "注册账号"}
          </CardTitle>
          <p className="text-xs text-[rgba(255,255,255,0.5)] font-mono-code">
            {mode === "login"
              ? "SECURE_ADMIN_ACCESS // LOCAL_AUTH"
              : "CREATE_NEW_ACCOUNT // LOCAL_AUTH"}
          </p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label className="text-[rgba(255,255,255,0.7)] text-xs">
                用户名
              </Label>
              <Input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="输入用户名"
                required
                className="bg-[rgba(255,255,255,0.05)] border-[rgba(0,229,255,0.2)] text-white placeholder:text-[rgba(255,255,255,0.3)] focus:border-[#00E5FF]"
              />
            </div>

            {mode === "register" && (
              <div className="space-y-2">
                <Label className="text-[rgba(255,255,255,0.7)] text-xs">
                  昵称
                </Label>
                <Input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="输入昵称（可选）"
                  className="bg-[rgba(255,255,255,0.05)] border-[rgba(0,229,255,0.2)] text-white placeholder:text-[rgba(255,255,255,0.3)] focus:border-[#00E5FF]"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label className="text-[rgba(255,255,255,0.7)] text-xs">
                密码
              </Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === "register" ? "至少6位" : "输入密码"}
                required
                className="bg-[rgba(255,255,255,0.05)] border-[rgba(0,229,255,0.2)] text-white placeholder:text-[rgba(255,255,255,0.3)] focus:border-[#00E5FF]"
              />
            </div>

            {error && (
              <p className="text-xs text-red-400 font-mono-code">{error}</p>
            )}

            <Button
              type="submit"
              disabled={loading}
              className="w-full bg-[#00E5FF] text-[#050A14] hover:bg-[#00E5FF]/90 font-display font-semibold tracking-wider"
              size="lg"
            >
              {loading ? (
                <span className="animate-pulse">处理中...</span>
              ) : mode === "login" ? (
                <>
                  <LogIn className="w-4 h-4 mr-2" />
                  登录
                </>
              ) : (
                <>
                  <UserPlus className="w-4 h-4 mr-2" />
                  注册
                </>
              )}
            </Button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => {
                  setMode(mode === "login" ? "register" : "login");
                  setError("");
                }}
                className="text-xs text-[#00E5FF]/70 hover:text-[#00E5FF] transition-colors"
              >
                {mode === "login" ? "没有账号？立即注册" : "已有账号？去登录"}
              </button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
