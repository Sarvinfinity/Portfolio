import profileImage from '../../imports/ChatGPT_Image_Jun_2__2026__12_35_47_AM-removebg-preview.png';
import RadarBackground from './RadarBackground';

export function AboutMe() {
  return (
    <section id="intro" className="py-24 bg-[#F7F6EF]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid gap-12 lg:grid-cols-[420px_minmax(0,1fr)] items-center">
          <div className="relative overflow-hidden rounded-[32px] border border-white/70 bg-white/95 p-6 shadow-[0_28px_80px_rgba(75,80,67,0.12)]">
            <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#4B5043]/30 to-transparent" />
            <div className="relative flex flex-col items-center gap-6 pt-10">
              <div className="relative w-80 h-80 rounded-[28px] overflow-hidden border border-slate-200/30 bg-slate-100 shadow-2xl">
                <img
                  src={profileImage}
                  alt="Sarvesh"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute left-6 top-24 hidden h-24 w-24 rounded-full border border-[#4B5043]/20 bg-[#4B5043]/10 blur-xl lg:block" />
              <div className="text-center">
                <p className="text-sm uppercase tracking-[0.36em] text-[#4B5043]/60">Profile</p>
                <h3 className="mt-4 text-3xl font-semibold text-[#111827]">Creative developer</h3>
                <p className="mt-4 text-base leading-7 text-[#475467]">
                  I build sleek, polished digital experiences that feel modern and refined.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="rounded-[32px] border border-white/70 bg-white/95 p-10 shadow-[0_22px_70px_rgba(75,80,67,0.1)]">
              <p className="text-xs uppercase tracking-[0.32em] text-[#4B5043]/70">About Me</p>
              <h2 className="mt-5 text-5xl font-semibold tracking-tight text-[#111827] md:text-6xl">
                Hi, I’m Sarvesh
              </h2>
              <p className="mt-8 text-lg leading-8 text-[#475467]">
                I’m a passionate developer focused on designing elegant, user-friendly web experiences.
                My work blends thoughtful UI, clean code, and a strong sense of visual hierarchy.
              </p>
              <p className="mt-4 text-lg leading-8 text-[#475467]">
                I enjoy translating ideas into polished digital products while keeping simplicity,
                clarity, and professional presentation front and center.
              </p>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-[#4B5043]/70">Focus</p>
                  <p className="mt-3 text-xl font-semibold text-[#111827]">Web UI & Design</p>
                </div>
                <div className="rounded-3xl border border-slate-200/70 bg-slate-50 p-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-[#4B5043]/70">Approach</p>
                  <p className="mt-3 text-xl font-semibold text-[#111827]">Minimal, polished, premium</p>
                </div>
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <button className="rounded-full bg-[#4B5043] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#5E6B4F]">
                  View My Work
                </button>
                <button className="rounded-full border border-[#4B5043] px-7 py-3 text-sm font-semibold text-[#4B5043] transition hover:bg-[#4B5043]/10">
                  Get in Touch
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
