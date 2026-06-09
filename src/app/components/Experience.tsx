export function Experience() {
  const experiences = [
    {
      id: 1,
      role: 'Senior Developer',
      company: 'Tech Solutions Inc.',
      description: 'Led development of scalable web applications and mentored junior developers.',
      technologies: ['React', 'Node.js', 'TypeScript', 'AWS']
    },
    {
      id: 2,
      role: 'Full Stack Developer',
      company: 'Digital Innovations',
      description: 'Built and maintained multiple client-facing applications with focus on performance.',
      technologies: ['JavaScript', 'Python', 'PostgreSQL', 'Docker']
    },
    {
      id: 3,
      role: 'Frontend Developer',
      company: 'Creative Studio',
      description: 'Developed responsive and accessible user interfaces for various web platforms.',
      technologies: ['React', 'CSS', 'Figma', 'REST APIs']
    }
  ];

  return (
    <section id="experience" className="min-h-screen py-20" style={{ backgroundColor: '#E2E8C0' }}>
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl mb-12 text-white">
          Experience
        </h2>
        <div className="space-y-8">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl mb-2" style={{ color: '#4B5043' }}>
                {exp.role}
              </h3>
              <h4 className="text-xl text-gray-700 mb-4">
                {exp.company}
              </h4>
              <p className="text-gray-600 mb-4">
                {exp.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {exp.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1 rounded-full text-sm"
                    style={{ backgroundColor: '#4B5043', color: 'white' }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
