import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-5xl mx-auto text-center">
        {/* Badge - Tailored to the Jazz L1 Role / Your Specialist Title */}
        <div className="inline-block mb-6 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
          Product Experience Design & Usability Specialist
        </div>

        {/* Headline - Your Name + Your Core Value Proposition */}
        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 leading-tight">
          Hi 👋 I'm Hamza<br />
          <span className="bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            Fullstack & UI/UX Engineer
          </span>
        </h1>

        {/* Description - Extracted from your Profile Summary & Zero Dawn Studios experience */}
        <p className="text-xl md:text-2xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
          Co-founder of Zero Dawn Studios. Bridging the gap between business goals and user needs through Design Thinking, React/Next.js, and Data-Driven Strategy.
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <button
            onClick={() => scrollToSection('projects')}
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-full font-semibold hover:shadow-lg hover:scale-105 transition-all"
          >
            View My Work
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="px-8 py-4 border-2 border-slate-300 text-slate-700 rounded-full font-semibold hover:border-blue-600 hover:text-blue-600 transition-all"
          >
            Get In Touch
          </button>
        </div>

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-6">
          <a
            href="https://github.com" // Add your specific GitHub URL here
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all text-slate-700 hover:text-blue-600"
          >
            <Github size={24} />
          </a>
          <a
            href="https://linkedin.com" // Add your specific LinkedIn URL here
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all text-slate-700 hover:text-blue-600"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="mailto:hamzafarooq49ml@gmail.com"
            className="p-3 bg-white rounded-full shadow-md hover:shadow-lg hover:scale-110 transition-all text-slate-700 hover:text-blue-600"
          >
            <Mail size={24} />
          </a>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={() => scrollToSection('about')}
          className="mt-16 animate-bounce text-slate-400 hover:text-blue-600 transition-colors"
        >
          <ArrowDown size={32} />
        </button>
      </div>
    </section>
  );
}