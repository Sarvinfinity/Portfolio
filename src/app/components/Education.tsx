import { motion } from "motion/react";
import { GraduationCap } from 'lucide-react';

interface EducationData {
  id: string;
  year: string;
  institution: string;
  degree: string;
  location: string;
  cgpa: string;
  specialization: string;
  achievements: string[];
  logo: React.ReactNode;
}

const educationData: EducationData[] = [
  {
    id: "edu1",
    year: "2022 - Present",
    institution: "University Name",
    degree: "B.Tech in AI & Data Science",
    location: "City, Country",
    cgpa: "8.5 / 10.0",
    specialization: "Artificial Intelligence, Machine Learning",
    achievements: [
      "Dean's List for consecutive semesters.",
      "President of the Student Technology Chapter.",
      "Published a research paper on predictive neural networks."
    ],
    logo: <GraduationCap className="w-16 h-16 text-[#54584A]" />
  }
];

export default function Education() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-white">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-[#2B2D26] mb-2 font-['Rajdhani'] uppercase tracking-wider">
            Academic Background
          </h2>
          <div className="h-px w-24 bg-[#54584A]/20" />
        </motion.div>

        <div className="space-y-16">
          {educationData.map((edu, index) => (
            <motion.div
              key={edu.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`flex flex-col-reverse md:flex-row gap-8 justify-between pb-16 ${index !== educationData.length - 1 ? 'border-b border-[#54584A]/10' : ''}`}
            >
              {/* Left Section: Academic Details */}
              <div className="flex-1 space-y-6">
                <div>
                  <div className="inline-block px-4 py-1.5 rounded-full bg-[#F5F3EE] border border-[#54584A]/10 text-[#54584A] text-sm font-semibold tracking-wide mb-4 shadow-sm">
                    {edu.year}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-[#2B2D26] tracking-tight mb-2">
                    {edu.institution}
                  </h3>
                  <div className="text-xl font-medium text-[#475467]">
                    {edu.degree}
                  </div>
                </div>

                <ul className="space-y-3 pt-2">
                  <li className="flex items-start gap-3">
                    <span className="text-[#54584A] font-semibold min-w-[120px]">Location:</span>
                    <span className="text-[#475467]">{edu.location}</span>
                  </li>
                  {edu.cgpa && (
                    <li className="flex items-start gap-3">
                      <span className="text-[#54584A] font-semibold min-w-[120px]">CGPA:</span>
                      <span className="text-[#475467]">{edu.cgpa}</span>
                    </li>
                  )}
                  {edu.specialization && (
                    <li className="flex items-start gap-3">
                      <span className="text-[#54584A] font-semibold min-w-[120px]">Specialization:</span>
                      <span className="text-[#475467]">{edu.specialization}</span>
                    </li>
                  )}
                  {edu.achievements && edu.achievements.length > 0 && (
                    <li className="flex items-start gap-3">
                      <span className="text-[#54584A] font-semibold min-w-[120px]">Achievements:</span>
                      <ul className="text-[#475467] space-y-1.5 list-disc list-inside">
                        {edu.achievements.map((ach, i) => (
                          <li key={i}>{ach}</li>
                        ))}
                      </ul>
                    </li>
                  )}
                </ul>
              </div>

              {/* Right Section: Institution Logo */}
              <div className="md:w-48 lg:w-64 flex-shrink-0 flex items-center md:items-start justify-start md:justify-center">
                <div className="w-32 h-32 md:w-48 md:h-48 bg-[#F5F3EE] rounded-3xl border border-[#54584A]/10 shadow-sm flex items-center justify-center overflow-hidden">
                  {edu.logo}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
