import { User, Briefcase, GraduationCap, LayoutGrid, Mail, ChevronLeft, ChevronRight } from 'lucide-react';
import largeLogo from '../../imports/ChatGPT_Image_Jun_2__2026__12_35_47_AM-removebg-preview.png';
import smallLogo from '../../imports/SARVINFINITY.png';

interface NavigationProps {
  activeSection: string;
  onNavigate: (section: string) => void;
  isCollapsed: boolean;
  onToggleCollapse: () => void;
}

const navItems = [
  { label: 'Intro', section: 'intro', icon: User },
  { label: 'Experience', section: 'experience', icon: Briefcase },
  { label: 'Education', section: 'education', icon: GraduationCap },
  { label: 'Works', section: 'works', icon: LayoutGrid },
  { label: 'Contact', section: 'contact', icon: Mail },
];

export function Navigation({ activeSection, onNavigate, isCollapsed, onToggleCollapse }: NavigationProps) {
  return (
    <nav className={`fixed z-50 transition-all duration-300 bg-[#54584A] shadow-xl 
      bottom-0 left-0 right-0 w-full flex-row px-2 py-3 border-t border-white/10
      md:top-0 md:bottom-0 md:right-auto md:flex-col md:justify-between md:border-r md:border-t-0 md:border-white/10 md:py-8 
      ${isCollapsed ? 'md:w-20 md:px-3' : 'md:w-72 md:px-6'} flex`}>
      {/* Collapse Toggle floating on the border line - Hidden on mobile */}
      <button
        onClick={onToggleCollapse}
        className="hidden md:flex absolute top-16 -right-4 z-50 h-8 w-8 rounded-full border border-white/15 bg-[#54584A] items-center justify-center text-white hover:bg-[#707566] shadow-md cursor-pointer transition-all duration-200"
        title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
      >
        {isCollapsed ? <ChevronRight className="h-4.5 w-4.5" /> : <ChevronLeft className="h-4.5 w-4.5" />}
      </button>

      <div className="flex md:block w-full justify-center">
        {/* Logo container - Hidden on mobile */}
        <button 
          onClick={() => onNavigate('intro')}
          className="hidden md:flex mb-8 w-full items-center justify-center transition-all duration-300 cursor-pointer outline-none hover:opacity-90"
          title="Go to Home"
        >
          {!isCollapsed ? (
            <img src={largeLogo} alt="Sarvinfinity Logo" className="max-h-16 w-auto object-contain p-2 drop-shadow-md transition-transform duration-300 hover:scale-105" />
          ) : (
            <img src={smallLogo} alt="Small Logo" className="h-12 w-auto object-contain drop-shadow-md transition-transform duration-300 hover:scale-105" />
          )}
        </button>

        <div className="hidden md:block my-8 h-px w-full bg-white/15" />

        {/* Nav Items */}
        <div className="flex flex-row md:flex-col justify-around w-full md:space-y-3 space-x-1 md:space-x-0">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.section || (item.section === 'works' && activeSection === 'project-detail');

            return (
              <button
                key={item.section}
                onClick={() => onNavigate(item.section)}
                className={`flex items-center justify-center md:w-full flex-col md:flex-row p-2 md:p-4 rounded-xl md:rounded-3xl text-center md:text-left text-[10px] md:text-sm font-medium transition ${
                  isCollapsed ? 'md:justify-center' : 'md:justify-start md:gap-3'
                } ${
                  isActive
                    ? 'bg-white/20 text-white shadow-inner'
                    : 'text-[#E8E3D8]/80 hover:bg-white/10 hover:text-white'
                }`}
                title={isCollapsed ? item.label : undefined}
              >
                <Icon className="h-5 w-5 flex-shrink-0 mb-1 md:mb-0" />
                <span className={`transition-all duration-300 ${isCollapsed ? 'hidden md:hidden' : 'block'} md:text-base truncate`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Text - Hidden on mobile */}
      <div className="hidden md:block">
        {!isCollapsed && (
          <div className="pt-8 text-sm text-[#E8E3D8]/70 transition-all duration-300 border-t border-white/10">
            <p className="uppercase tracking-[0.28em] text-[10px] text-white/50">Navigation</p>
            <p className="mt-3 text-xs leading-5 text-white/40">Premium portfolio navigation with an aviation aesthetic.</p>
          </div>
        )}
        {isCollapsed && (
          <div className="pt-8 text-center text-white/30 border-t border-white/10">
            <span className="text-[10px] uppercase font-bold tracking-wider">NAV</span>
          </div>
        )}
      </div>
    </nav>
  );
}
