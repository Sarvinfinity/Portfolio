import { Briefcase, BookOpen, Home, Mail, Sparkles } from 'lucide-react';
import logo from '../../imports/ChatGPT_Image_Jun_2__2026__12_35_47_AM-removebg-preview-1.png';

interface NavigationProps {
  activeSection: string;
  onNavigate: (section: string) => void;
}

const navItems = [
  { label: 'Intro', section: 'intro', icon: Home },
  { label: 'Experience', section: 'experience', icon: Briefcase },
  { label: 'Education', section: 'education', icon: BookOpen },
  { label: 'Works', section: 'works', icon: Sparkles },
  { label: 'Contact', section: 'contact', icon: Mail },
];

export function Navigation({ activeSection, onNavigate }: NavigationProps) {
  return (
    <nav className="fixed inset-y-0 left-0 z-50 w-72 border-r border-white/10 bg-[#4B5043] px-6 py-8 shadow-xl">
      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="mb-8 w-full overflow-hidden rounded-3xl bg-white/10">
            <img src={logo} alt="Logo" className="w-full object-contain p-4" />
          </div>
          <div className="my-8 h-px w-full bg-white/15" />
          <div className="space-y-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.section;

              return (
                <button
                  key={item.section}
                  onClick={() => onNavigate(item.section)}
                  className={`flex w-full items-center gap-3 rounded-3xl px-4 py-4 text-left text-sm font-medium transition ${
                    isActive
                      ? 'bg-white/10 text-white shadow-inner'
                      : 'text-white/70 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  <span className="text-base">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="pt-8 text-sm text-slate-200/70">
          <p className="uppercase tracking-[0.28em]">Navigation</p>
          <p className="mt-3 text-sm leading-6 text-slate-200/60">A balanced and minimal sidebar for quick access.</p>
        </div>
      </div>
    </nav>
  );
}
