import { motion } from "motion/react";
import { Briefcase, Building2, Globe2, Plane } from 'lucide-react';

interface ExperienceData {
  id: string;
  company: string;
  logo: React.ReactNode;
  role: string;
  duration: string;
  location: string;
  description: string;
  achievements: string[];
  technologies: string[];
}

const experiences: ExperienceData[] = [
  {
    id: "exp1",
    company: "Telkom University",
    logo: <Globe2 className="w-12 h-12 text-[#54584A]" />,
    role: "International Mobility Program",
    duration: "2024 - Present",
    location: "Indonesia",
    description: "Participated in a global exchange program focusing on advanced software engineering and cross-cultural technological innovation.",
    achievements: [
      "Collaborated with international teams on complex software architecture.",
      "Developed cross-cultural communication and rapid prototyping skills.",
      "Engaged in advanced algorithms and system design workshops."
    ],
    technologies: ["React", "Node.js", "System Design", "Agile"]
  },
  {
    id: "exp2",
    company: "Government of India",
    logo: <Building2 className="w-12 h-12 text-[#54584A]" />,
    role: "Smart India Hackathon (SIH) Participant",
    duration: "2023",
    location: "India",
    description: "Developed an innovative solution for national-level challenges. Gained hands-on experience in rapid prototyping and teamwork under pressure.",
    achievements: [
      "Built a functional prototype within a strict 36-hour timeframe.",
      "Automated key data processing pipelines to improve efficiency by 40%.",
      "Collaborated closely with mentors to align technical output with business needs."
    ],
    technologies: ["Python", "FastAPI", "TensorFlow", "Docker"]
  },
  {
    id: "exp3",
    company: "University Name",
    logo: <Briefcase className="w-12 h-12 text-[#54584A]" />,
    role: "AI & Data Science Undergrad",
    duration: "2022 - Present",
    location: "City, Country",
    description: "Pursuing a comprehensive curriculum in artificial intelligence, machine learning, and data structures. Building a strong foundation for future innovations.",
    achievements: [
      "Developed multiple predictive models for academic projects.",
      "Collaborated on a major university research paper regarding neural networks.",
      "Led the student tech chapter focusing on modern web technologies."
    ],
    technologies: ["Python", "SQL", "Machine Learning", "Data Analysis"]
  }
];

export default function Timeline() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-[#F7F6EF] min-h-screen">
      <div className="max-w-5xl mx-auto">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-[#2B2D26] mb-4 font-['Rajdhani'] uppercase tracking-wider">Experience</h2>
          <p className="text-[#475467] text-lg max-w-2xl mx-auto">
            A summary of my professional experience, internships, leadership roles, and industry exposure.
          </p>
        </motion.div>

        {/* Experience List */}
        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="flex flex-col md:flex-row gap-8 md:items-center bg-white/70 backdrop-blur-sm rounded-3xl p-8 md:p-10 border border-[#54584A]/10 shadow-[0_8px_30px_rgb(0,0,0,0.03)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.06)] transition-all">
                
                {/* Left Section: Logo */}
                <div className="flex-shrink-0 w-24 h-24 md:w-40 md:h-40 flex items-center justify-center bg-white rounded-2xl border border-[#54584A]/5 shadow-sm">
                  {exp.logo}
                </div>

                {/* Right Section: Content */}
                <div className="flex-1 space-y-5 w-full">
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold text-[#2B2D26] tracking-tight">{exp.role}</h3>
                    <div className="mt-2 text-[#54584A] font-semibold text-base md:text-lg">
                      {exp.duration}
                    </div>
                    <div className="text-[#475467] font-medium mt-1">
                      {exp.company} <span className="mx-2">•</span> {exp.location}
                    </div>
                  </div>

                  <p className="text-[#475467] text-base leading-relaxed max-w-3xl">
                    {exp.description}
                  </p>

                  <div className="space-y-2">
                    {exp.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <span className="text-[#54584A] mt-1.5 text-lg leading-none">•</span>
                        <span className="text-[#475467] text-sm md:text-base">{achievement}</span>
                      </div>
                    ))}
                  </div>

                  {/* Technologies */}
                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="pt-4 flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <span 
                          key={i} 
                          className="px-3 py-1.5 bg-white border border-[#54584A]/20 rounded-full text-xs font-semibold text-[#54584A] shadow-sm hover:bg-[#54584A] hover:text-white transition-colors cursor-default"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
