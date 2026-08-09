import { motion } from "motion/react";
import { ArrowUpRight } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
}

interface WorksProps {
  onSelectProject: (project: Project) => void;
}

export function Works({ onSelectProject }: WorksProps) {
  const projects: Project[] = [
    {
      id: 1,
      title: 'CIT Knowledge Assistant (RAG)',
      description: 'An intelligent Retrieval-Augmented Generation system for comprehensive institutional knowledge querying and discovery.',
      image: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&h=600&fit=crop',
      tags: ['AI/ML', 'RAG', 'Python', 'LLMs']
    },
    {
      id: 2,
      title: 'Nidhi.AI',
      description: 'AI-powered financial insights platform empowering smarter investment decisions through predictive analytics.',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
      tags: ['FinTech', 'Data Science', 'React']
    },
    {
      id: 3,
      title: 'Acoustic Canopy',
      description: 'Advanced soundscape analysis tool utilizing machine learning for environmental noise classification.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      tags: ['IoT', 'Audio Processing', 'Machine Learning']
    },
    {
      id: 4,
      title: 'Prizo',
      description: 'A modern, responsive platform designed for seamless event management and prize distribution.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      tags: ['Frontend', 'TypeScript', 'Web Design']
    },
    {
      id: 5,
      title: 'Smart Household Waste Recycling',
      description: 'An IoT-enabled waste segregation system to optimize local recycling workflows and community sustainability.',
      image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=800&h=600&fit=crop',
      tags: ['IoT', 'Sustainability', 'Hardware']
    }
  ];

  return (
    <section id="works" className="min-h-screen py-24 bg-[#F5F3EE]">
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="text-xs uppercase tracking-[0.32em] text-[#707566] font-semibold mb-3">Innovation & Development</p>
            <h2 className="text-5xl font-bold tracking-tight text-[#2B2D26] font-['Rajdhani']">
              Featured Projects
            </h2>
          </div>
          <p className="max-w-md text-[#475467] font-light leading-relaxed">
            A selection of my recent work in artificial intelligence, frontend development, and intelligent systems.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={project.id} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              onClick={() => onSelectProject(project)}
              className="group cursor-pointer relative bg-white/40 backdrop-blur-xl rounded-3xl overflow-hidden border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_20px_40px_rgb(84,88,74,0.12)] transition-all duration-500 flex flex-col h-full hover:-translate-y-2"
            >
              <div className="relative h-64 overflow-hidden rounded-t-3xl m-2">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#54584A]/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500 rounded-2xl" />
                
                {/* Arrow Icon */}
                <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md p-2 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                  <ArrowUpRight className="w-5 h-5 text-white" />
                </div>
              </div>
              
              <div className="p-6 flex flex-col justify-between flex-grow">
                <div>
                  <h3 className="text-xl font-bold text-[#2B2D26] mb-3 group-hover:text-[#54584A] transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-[#475467] text-sm leading-relaxed mb-6 font-light">
                    {project.description}
                  </p>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wider uppercase bg-[#54584A]/5 border border-[#54584A]/10 text-[#54584A]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
