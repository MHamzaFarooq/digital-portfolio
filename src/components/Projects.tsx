import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Voicedrop.ai',
      description: 'An AI-powered communication platform. As Product Experience Specialist, I architected the analytics dashboards and optimized the frontend, achieving a 24% reduction in page load times and boosting user engagement.',
      tags: ['React', 'Next.js', 'Product Design', 'AI Integration'],
      image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=800', // AI/Tech visual
      github: 'https://github.com', // Replace if public, or keep as placeholder
      live: 'https://www.voicedrop.ai/'
    },
    {
      title: '1Lookup.io',
      description: 'A high-performance OSINT and data intelligence tool. Designed an intuitive interface for complex data retrieval, focusing on reducing cognitive load for users conducting high-volume searches.',
      tags: ['Data Visualization', 'SaaS', 'UI/UX', 'API Integration'],
      image: 'https://images.pexels.com/photos/5716001/pexels-photo-5716001.jpeg?auto=compress&cs=tinysrgb&w=800', // Data/Search visual
      github: 'https://github.com',
      live: 'https://www.1lookup.io/'
    },
    {
      title: '1Capture.io',
      description: 'Automated screen capture and workflow solution. Engineered the user journey to minimize friction in the capture process, resulting in a seamless "moment of delight" for professional users.',
      tags: ['Automation', 'Workflow Optimization', 'TypeScript', 'Tailwind'],
      image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=800', // Workflow/Desktop visual
      github: 'https://github.com',
      live: 'https://www.1capture.io/'
    }
  ];

  return (
    <section id="projects" className="py-24 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-6"></div>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            A selection of my recent work showcasing Product Design, Analytics, and Fullstack Engineering.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center gap-4 pb-6">
                  {/* Github Link - Optional if code is private */}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    <Github size={20} />
                  </a>
                  {/* Live Link */}
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white rounded-full hover:bg-blue-600 hover:text-white transition-colors"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {project.title}
                </h3>
                <p className="text-slate-600 mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-blue-50 text-blue-700 text-sm rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}