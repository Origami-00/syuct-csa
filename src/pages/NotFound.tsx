import { Button } from '@/components/ui/button';
import { Link } from 'react-router';
import { Home, AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center relative"
      style={{ backgroundColor: '#050A14' }}
    >
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,229,255,0.5) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="text-center relative z-10">
        <AlertTriangle className="w-12 h-12 text-[#F5A623] mx-auto mb-4 opacity-60" />
        <h1 className="font-display font-bold text-6xl text-white mb-2">404</h1>
        <p className="font-mono-code text-sm text-[#00E5FF] mb-2">PAGE_NOT_FOUND</p>
        <p className="text-sm text-[rgba(255,255,255,0.5)] mb-8">
          请求的页面不存在或已被移除
        </p>
        <Button
          asChild
          className="bg-[#00E5FF] text-[#050A14] hover:bg-[#00E5FF]/80 font-display font-semibold tracking-wider"
        >
          <Link to="/">
            <Home className="w-4 h-4 mr-2" />
            返回首页
          </Link>
        </Button>
      </div>
    </div>
  );
}
