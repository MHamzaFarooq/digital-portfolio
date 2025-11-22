import { BarChart, Code2, Database, Layers, Layout, Palette } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      icon: Palette,
      title: 'Product Design & Usability',
      skills: ['Figma & Adobe XD', 'User Journey Mapping', 'Usability Testing (A/B)', 'Design Thinking', 'Prototyping', 'Hotjar']
    },
    {
      icon: Layout,
      title: 'Frontend Engineering',
      skills: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'UI/UX Implementation', 'Responsive Design']
    },
    {
      icon: BarChart,
      title: 'Data & Analytics',
      skills: ['Data Analysis', 'KPI Monitoring', 'SQL', 'Supabase', 'NPS/CES Analysis', 'Google Analytics']
    },
    {
      icon: Layers,
      title: 'Strategy & Tools',
      skills: ['Agile/Scrum', 'Jira & Slack', 'SDLC', 'MS PowerPoint (Expert)', 'Strategic Planning', 'Technical Research']
    }
  ];

  return (
    <section id="skills" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Skills & Competencies
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto mb-6"></div>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            A multidisciplinary toolkit bridging the gap between Engineering, Design, and Business Strategy.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl flex items-center justify-center mb-6">
                <category.icon className="text-blue-600" size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-6">
                {category.title}
              </h3>
              <ul className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <li
                    key={skillIndex}
                    className="text-slate-600 flex items-center gap-2"
                  >
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">
            Continuous Learning Mindset
          </h3>
          <p className="text-xl text-blue-50 max-w-2xl mx-auto leading-relaxed">
            Passionate about actively seeking mentorship, adapting to rapid technological shifts, 
            and mastering new frameworks to drive innovation in Digital Platforms.
          </p>
        </div>
      </div>
    </section>
  );
}