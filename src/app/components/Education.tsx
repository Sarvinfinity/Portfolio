export function Education() {
  const education = [
    {
      id: 1,
      degree: 'Bachelor of Technology',
      field: 'Computer Science',
      institution: 'University of Technology',
      achievements: [
        'Graduated with Honors',
        'Dean\'s List for 3 consecutive years',
        'Led student tech club'
      ]
    },
    {
      id: 2,
      degree: 'Certifications',
      field: 'Professional Development',
      institution: 'Various Platforms',
      achievements: [
        'AWS Certified Solutions Architect',
        'Google Cloud Professional',
        'Full Stack Web Development Certification'
      ]
    }
  ];

  return (
    <section id="education" className="min-h-screen py-20" style={{ backgroundColor: '#E2E8C0' }}>
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl mb-12" style={{ color: '#4B5043' }}>
          Education
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          {education.map((edu) => (
            <div
              key={edu.id}
              className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <h3 className="text-2xl mb-2" style={{ color: '#E2E8C0' }}>
                {edu.degree}
              </h3>
              <h4 className="text-xl text-gray-700 mb-2">
                {edu.field}
              </h4>
              <p className="text-gray-600 mb-4">
                {edu.institution}
              </p>
              <ul className="space-y-2">
                {edu.achievements.map((achievement, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-gray-600">
                    <span style={{ color: '#4B5043' }}>•</span>
                    {achievement}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
