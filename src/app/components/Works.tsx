import Slider from 'react-slick';

export function Works() {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-featured online shopping platform with payment integration',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&h=600&fit=crop',
      tags: ['React', 'Node.js', 'Stripe']
    },
    {
      id: 2,
      title: 'Project Management Tool',
      description: 'Collaborative workspace for teams to manage projects efficiently',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&h=600&fit=crop',
      tags: ['TypeScript', 'PostgreSQL', 'WebSocket']
    },
    {
      id: 3,
      title: 'Analytics Dashboard',
      description: 'Real-time data visualization and reporting platform',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop',
      tags: ['D3.js', 'React', 'Python']
    },
    {
      id: 4,
      title: 'Social Media App',
      description: 'Modern social networking platform with real-time messaging',
      image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop',
      tags: ['React Native', 'Firebase', 'Redux']
    },
    {
      id: 5,
      title: 'Learning Management System',
      description: 'Educational platform for online courses and student management',
      image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800&h=600&fit=crop',
      tags: ['Vue.js', 'Express', 'MongoDB']
    }
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        }
      }
    ]
  };

  return (
    <section id="works" className="min-h-screen py-20" style={{ backgroundColor: '#E2E8C0' }}>
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl mb-12 text-white">
          Works
        </h2>
        <div className="works-slider">
          <Slider {...settings}>
            {projects.map((project) => (
              <div key={project.id} className="px-4">
                <div className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow h-full">
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl mb-2" style={{ color: '#E2E8C0' }}>
                      {project.title}
                    </h3>
                    <p className="text-gray-600 mb-4">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 rounded-full text-sm text-white"
                          style={{ backgroundColor: '#E2E8C0' }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
