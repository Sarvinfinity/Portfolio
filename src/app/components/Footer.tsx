export function Footer() {
  return (
    <footer className="w-full border-t border-[#54584A]/10 bg-white/50 backdrop-blur-md py-8 mt-12 px-6 flex flex-col md:flex-row items-center justify-between text-[#475467]">
      <div className="flex flex-col items-center md:items-start gap-1">
        <span className="font-bold text-[#2B2D26] tracking-wider uppercase text-sm font-['Rajdhani']">
          SARVINFINITY
        </span>
        <span className="text-xs font-medium">
          © {new Date().getFullYear()} Sarvesh. All rights reserved.
        </span>
      </div>
      
      <div className="flex items-center gap-6 mt-4 md:mt-0 text-sm">
        <a href="#" className="hover:text-[#2B2D26] transition-colors font-medium">GitHub</a>
        <a href="#" className="hover:text-[#2B2D26] transition-colors font-medium">LinkedIn</a>
        <a href="#" className="hover:text-[#2B2D26] transition-colors font-medium">Twitter</a>
      </div>
    </footer>
  );
}
