import { Code2, Palette, Rocket } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Code2,
      title: 'Fullstack Engineering',
      description: 'Engineered scalable web apps using React & Next.js, optimizing code to reduce page load times by 24%.'
    },
    {
      icon: Palette,
      title: 'Product Experience',
      description: 'Expert in Customer Journey Mapping, Figma Prototyping, and Usability Testing to bridge business goals and user needs.'
    },
    {
      icon: Rocket,
      title: 'Strategic Growth',
      description: 'Driving business impact through data-informed decisions and Analytics, increasing revenue streams by 30% year-over-year.'
    }
  ];

  return (
    <section id="about" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Big Stat Card - Using your 98% Satisfaction Metric */}
          <div className="bg-gradient-to-br from-blue-100 to-cyan-100 rounded-3xl p-8 aspect-square flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl md:text-8xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent mb-4">
                98%
              </div>
              <p className="text-xl text-slate-700 font-medium">Client Satisfaction Rating</p>
              <p className="text-sm text-slate-500 mt-2">Across 50+ Delivered Projects</p>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-slate-900">
              Bridging the gap between Business Goals and User Needs
            </h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              I am a Product-focused Computer Science graduate and the <strong>Co-founder of Zero Dawn Studios</strong>. 
              I specialize in UI/UX Design, Digital Product Management, and Usability Testing. 
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              My approach combines technical expertise in <strong>React & Next.js</strong> with rigorous <strong>Design Thinking</strong> methodologies. 
              I thrive on identifying gaps in Customer Experience (CX), crafting data-driven prototypes, and delivering solutions that drive measurable business growth.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-xl flex items-center justify-center mb-6">
                <feature.icon className="text-blue-600" size={28} />
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-3">
                {feature.title}
              </h4>
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}