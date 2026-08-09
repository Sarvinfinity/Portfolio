import { motion } from "motion/react";
import { ArrowLeft, ExternalLink, Github, Sparkles } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

interface ProjectDetailsProps {
  project: Project;
  onBack: () => void;
}

export default function ProjectDetails({ project, onBack }: ProjectDetailsProps) {
  // Mock detailed content matching project ID
  const detailData: Record<number, { features: string[]; stats: string; client: string; role: string }> = {
    1: {
      features: [
        "Fully integrated Stripe checkout flows with support for dynamic coupons.",
        "Real-time inventory sync and low-stock alerts using WebSockets.",
        "Interactive dashboard for shop admins with monthly sales chart rendering.",
        "Responsive product catalog with multi-layered filters and fuzzy search search."
      ],
      stats: "32% Sales conversion rate improvement in Beta",
      client: "Aura Boutique Ltd.",
      role: "Lead Full-Stack Architect"
    },
    2: {
      features: [
        "Drag-and-drop kanban boards with instant collaborative updates.",
        "Thread-based nested messaging within task cards.",
        "Detailed burndown charts and sprint performance metrics.",
        "Automated GitHub action hooks to link commit messages with task cards."
      ],
      stats: "Average team time-to-deliver reduced by 18%",
      client: "InnovateLabs Corp",
      role: "Lead Systems Developer"
    },
    3: {
      features: [
        "High-performance interactive SVG charts utilizing D3.js transitions.",
        "Custom SQL database reporting builder with automated scheduling.",
        "Role-based secure dashboard sharing with token permissions.",
        "PDF/CSV report export with server-side generation."
      ],
      stats: "Processes over 1.2M logs per minute in production",
      client: "FinQuery Analytics",
      role: "Frontend Engineer"
    },
    4: {
      features: [
        "Native mobile navigation flows optimized for iOS and Android.",
        "End-to-end encrypted messaging channels using WebRTC.",
        "Offline-first local syncing database utilizing SQLite/WatermelonDB.",
        "Sophisticated user profile feeds with media upload and editing features."
      ],
      stats: "Maintained 4.8 star rating on App Store",
      client: "SocialLoop",
      role: "Mobile App Developer"
    },
    5: {
      features: [
        "Interactive course player with automatic resume-from-last-location state.",
        "Robust quiz builder with automated grading and certification engine.",
        "Instructor dashboard displaying student completion rate and drop-off graphs.",
        "Discussion boards with code highlight support."
      ],
      stats: "Hosted 45,000 active students in 2025",
      client: "EduSphere Ltd.",
      role: "Full-Stack Engineer"
    }
  };

  const currentDetails = detailData[project.id] || {
    features: [
      "Custom interactive module rendering.",
      "High performance responsive designs optimized for mobile and desktop screens.",
      "Automated system state logging and error checking."
    ],
    stats: "N/A",
    client: "Internal Research Project",
    role: "Sole Creator"
  };

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="py-16 px-6 lg:px-12 bg-[#F7F6EF] min-h-screen w-full flex flex-col justify-center"
    >
      <div className="max-w-4xl w-full mx-auto space-y-10">
        
        {/* Back Navigation Button */}
        <div>
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 rounded-full border border-[#4B5043]/30 bg-white/60 px-5 py-2.5 text-sm font-semibold text-[#4B5043] transition hover:bg-[#4B5043] hover:text-white shadow-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Projects
          </button>
        </div>

        {/* Project Showpiece Hero */}
        <div className="relative rounded-[32px] overflow-hidden border border-white bg-slate-100 shadow-2xl h-[420px]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 right-8 text-white">
            <span className="inline-flex rounded-full bg-white/25 backdrop-blur-md px-4 py-1.5 text-xs font-semibold tracking-wider mb-3">
              Project Showcase
            </span>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight">{project.title}</h2>
          </div>
        </div>

        {/* Content Breakdown */}
        <div className="grid md:grid-cols-12 gap-8 items-start">
          
          {/* Main Info */}
          <div className="md:col-span-8 space-y-8">
            <div className="rounded-3xl border border-white/70 bg-white/90 p-8 shadow-sm space-y-6">
              <div>
                <h3 className="text-xl font-bold text-[#111827] mb-3">Project Overview</h3>
                <p className="text-lg leading-relaxed text-[#475467]">
                  {project.description}. Built with a strong emphasis on clean code architecture, 
                  responsive user experience design, and modern best practices.
                </p>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#111827] mb-4">Key System Features</h3>
                <ul className="space-y-3.5">
                  {currentDetails.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-[#475467]">
                      <div className="mt-1 rounded-full bg-[#4B5043]/10 p-1 text-[#4B5043]">
                        <Sparkles className="h-3.5 w-3.5" />
                      </div>
                      <span className="leading-relaxed">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Sidebar Project Meta */}
          <div className="md:col-span-4 space-y-6">
            
            {/* Tech & Specifications */}
            <div className="rounded-3xl border border-white/70 bg-white/90 p-6 shadow-sm space-y-4">
              <h4 className="font-bold text-[#111827] uppercase tracking-wider text-xs">Technologies</h4>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3.5 py-1.5 rounded-full text-xs font-semibold bg-[#4B5043] text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Client & Role */}
            <div className="rounded-3xl border border-white/70 bg-white/90 p-6 shadow-sm space-y-4">
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#4B5043]/70">Client</span>
                <p className="font-semibold text-[#111827] mt-0.5">{currentDetails.client}</p>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold tracking-widest text-[#4B5043]/70">Role</span>
                <p className="font-semibold text-[#111827] mt-0.5">{currentDetails.role}</p>
              </div>
              {currentDetails.stats !== "N/A" && (
                <div className="pt-2 border-t border-slate-100">
                  <span className="text-[10px] uppercase font-bold tracking-widest text-[#4B5043]/70">Metrics</span>
                  <p className="text-sm font-semibold text-emerald-700 mt-0.5">{currentDetails.stats}</p>
                </div>
              )}
            </div>

            {/* Actions / Links */}
            <div className="rounded-3xl border border-white/70 bg-white/90 p-6 shadow-sm flex flex-col gap-3">
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#4B5043] py-3 text-sm font-semibold text-white transition hover:bg-[#5E6B4F] shadow-sm"
              >
                <ExternalLink className="h-4 w-4" />
                Live Preview
              </a>
              <a
                href="#"
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 py-3 text-sm font-semibold text-[#4B5043] transition hover:bg-slate-50"
              >
                <Github className="h-4 w-4" />
                View Source Code
              </a>
            </div>
            
          </div>

        </div>

      </div>
    </motion.section>
  );
}
