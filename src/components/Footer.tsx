import { Shield, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer
      className="relative py-8 border-t border-[rgba(255,255,255,0.05)]"
      style={{ zIndex: 2 }}
    >
      <div className="section-container flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Shield className="w-5 h-5 text-[rgba(0,229,255,0.5)]" />
          <span className="font-mono-code text-xs text-[rgba(255,255,255,0.4)] tracking-wider">
            SYUCT CSA &copy; {new Date().getFullYear()}
          </span>
        </div>

        <div className="flex items-center gap-1 text-xs text-[rgba(255,255,255,0.3)]">
          <span>Made with</span>
          <Heart className="w-3 h-3 text-[#00E5FF]" />
          <span>by SYUCT Cybersecurity Association</span>
        </div>

        <div className="font-mono-code text-[10px] text-[rgba(255,255,255,0.25)] tracking-wider">
          {'// SECURE THE FUTURE'}
        </div>
      </div>
    </footer>
  );
}
