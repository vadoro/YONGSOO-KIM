import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  ExternalLink, 
  ChevronRight, 
  Award, 
  BookOpen, 
  GraduationCap, 
  Briefcase, 
  Users, 
  Mic2, 
  Globe,
  Menu,
  X
} from 'lucide-react';
import { CV_DATA } from './data';
import photo from './photo.jpg';

const Section = ({ id, title, children, icon: Icon }: { id: string, title: string, children: React.ReactNode, icon: any }) => (
  <motion.section 
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, ease: "easeOut" }}
    className="py-16 md:py-24 border-b border-gray-100 last:border-0"
  >
    <div className="flex items-center gap-4 mb-12">
      <div className="w-14 h-14 liquid-glass flex items-center justify-center rounded-xl animate-liquid">
        <Icon size={28} className="text-black" />
      </div>
      <h2 className="section-title mb-0 flex-1">{title}</h2>
    </div>
    {children}
  </motion.section>
);

interface NavItemProps {
  key?: string;
  href: string;
  label: string;
  active: boolean;
  onClick: () => void;
}

const NavItem = ({ href, label, active, onClick }: NavItemProps) => (
  <a 
    href={href}
    onClick={(e) => {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      onClick();
    }}
    className={`group flex items-center gap-3 py-2 text-sm font-medium transition-all ${active ? 'text-accent' : 'text-gray-500 hover:text-black'}`}
  >
    <span className={`h-[2px] transition-all duration-300 ${active ? 'w-8 bg-accent' : 'w-0 bg-black group-hover:w-4'}`} />
    {label}
  </a>
);

export default function App() {
  const [activeSection, setActiveSection] = useState('profile');
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['profile', 'education', 'experience', 'societies', 'awards', 'research', 'lectures'];
      const current = sections.find(section => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 150 && rect.bottom >= 150;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'profile', label: 'Profile', icon: Users },
    { id: 'education', label: 'Education', icon: GraduationCap },
    { id: 'experience', label: 'Experience', icon: Briefcase },
    { id: 'societies', label: 'Societies', icon: Globe },
    { id: 'awards', label: 'Awards', icon: Award },
    { id: 'research', label: 'Research', icon: BookOpen },
    { id: 'lectures', label: 'Lectures', icon: Mic2 },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      {/* Mobile Header */}
      <header className="md:hidden fixed top-0 left-0 right-0 z-50 liquid-glass border-b border-black/10 p-4 flex justify-between items-center">
        <h1 className="font-display font-black text-xl tracking-tighter">YONGSOO KIM</h1>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside className={`
        fixed md:sticky top-0 h-screen w-full md:w-80 z-40 border-r border-black/5 p-8 flex flex-col justify-between
        transition-transform duration-500 ease-in-out liquid-glass-dark
        ${isMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div>
          <div className="mb-16 hidden md:block">
            <h1 className="font-display font-black text-4xl leading-none tracking-tighter mb-2">
              YONGSOO<br />KIM
            </h1>
            <div className="w-12 h-2 bg-accent" />
          </div>

          <nav className="space-y-2">
            {navLinks.map(link => (
              <NavItem 
                key={link.id}
                href={`#${link.id}`}
                label={link.label}
                active={activeSection === link.id}
                onClick={() => setIsMenuOpen(false)}
              />
            ))}
          </nav>
        </div>

        <div className="space-y-6 pt-8 border-t border-gray-100">
          <div className="flex flex-col gap-3 text-sm">
            <a href={`mailto:${CV_DATA.contact.email}`} className="flex items-center gap-3 hover-orange">
              <Mail size={16} /> {CV_DATA.contact.email}
            </a>
            <div className="flex items-center gap-3 text-gray-500">
              <Phone size={16} /> {CV_DATA.contact.phone}
            </div>
            <div className="flex items-center gap-3 text-gray-500">
              <MapPin size={16} /> {CV_DATA.contact.office.ko}
            </div>
          </div>
          <div className="flex gap-4">
            <a href={CV_DATA.contact.github} target="_blank" rel="noopener noreferrer" className="p-2 border border-black hover:bg-black hover:text-white transition-all">
              <Github size={18} />
            </a>
            <a href={CV_DATA.contact.researchGate} target="_blank" rel="noopener noreferrer" className="p-2 border border-black hover:bg-black hover:text-white transition-all">
              <Globe size={18} />
            </a>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 bg-[#fafafa] p-6 md:p-16 lg:p-24 mt-16 md:mt-0 relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden -z-10">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-accent/5 blur-[120px] animate-liquid" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-accent/5 blur-[120px] animate-liquid" style={{ animationDelay: '-5s' }} />
        </div>

        {/* Hero Section */}
        <section className="mb-24 flex flex-col lg:flex-row gap-12 items-start">
          <div className="flex-1">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-accent font-display font-bold tracking-widest uppercase text-sm mb-4 block">Professor & Researcher</span>
              <h1 className="text-6xl md:text-8xl font-display font-black tracking-tighter mb-6 leading-[0.9] p-4 liquid-glass rounded-3xl animate-liquid w-fit">
                {CV_DATA.name.ko}<br />
                <span className="text-stroke">{CV_DATA.name.en}</span>
              </h1>
              <div className="space-y-2 mb-8">
                {CV_DATA.titles.map((title, i) => (
                  <p key={i} className="text-lg md:text-xl font-medium text-gray-800">
                    {title.ko}
                  </p>
                ))}
              </div>
              <p className="text-gray-500 font-medium tracking-tight uppercase">
                {CV_DATA.researchFields.ko}
              </p>
            </motion.div>
          </div>
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-full lg:w-96 aspect-[3/4] relative group"
          >
            <div className="absolute inset-0 border-2 border-accent/30 translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500 rounded-2xl liquid-glass" />
            <div className="absolute inset-0 bg-black rounded-2xl overflow-hidden" />
            <img 
              src={photo} 
              alt={CV_DATA.name.ko}
              className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </section>

        {/* Profile */}
        <Section id="profile" title="Profile" icon={Users}>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-6 p-8 liquid-glass rounded-3xl">
              <p className="text-xl leading-relaxed font-medium">
                {CV_DATA.profile.ko}
              </p>
            </div>
            <div className="space-y-6 p-8 liquid-glass rounded-3xl">
              <p className="text-gray-600 leading-relaxed italic">
                {CV_DATA.profile.en}
              </p>
            </div>
          </div>
        </Section>

        {/* Education */}
        <Section id="education" title="Education" icon={GraduationCap}>
          <div className="grid sm:grid-cols-2 gap-6">
            {CV_DATA.education.map((edu, i) => (
              <div key={i} className="p-8 liquid-glass rounded-3xl group hover:-translate-y-1 transition-all duration-300">
                <span className="font-display font-bold text-2xl text-accent/30 group-hover:text-accent transition-colors duration-300 block mb-4">
                  {edu.period}
                </span>
                <div>
                  <h3 className="text-xl font-bold mb-2">{edu.institution}</h3>
                  <p className="text-gray-600">{edu.degree}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* Experience */}
        <Section id="experience" title="Experience" icon={Briefcase}>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CV_DATA.experience.map((exp, i) => (
              <div key={i} className="p-6 liquid-glass rounded-2xl group hover:-translate-y-1 transition-all duration-300">
                <span className="text-sm font-bold text-accent block mb-2">{exp.period}</span>
                <p className="font-medium leading-tight">{exp.role}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Societies */}
        <Section id="societies" title="Academic Societies" icon={Globe}>
          <div className="grid sm:grid-cols-2 gap-4">
            {CV_DATA.societies.map((soc, i) => (
              <div key={i} className="flex justify-between items-center p-6 liquid-glass rounded-2xl group hover:border-accent/30 transition-all duration-300">
                <p className="font-bold group-hover:text-accent transition-colors duration-300">{soc.role}</p>
                <span className="text-sm font-mono text-gray-400">{soc.period}</span>
              </div>
            ))}
          </div>
        </Section>

        {/* Awards */}
        <Section id="awards" title="Awards" icon={Award}>
          <div className="grid sm:grid-cols-2 gap-4">
            {CV_DATA.awards.map((award, i) => (
              <div key={i} className="flex items-start gap-4 p-6 liquid-glass rounded-2xl group hover:bg-black hover:text-white transition-all duration-500">
                <Award className="mt-1 flex-shrink-0 text-accent group-hover:text-white" size={20} />
                <p className="font-medium">{award}</p>
              </div>
            ))}
          </div>
        </Section>

        {/* Research */}
        <Section id="research" title="Research" icon={BookOpen}>
          <div className="space-y-16">
            <div>
              <h3 className="font-display text-2xl font-bold mb-8 flex items-center gap-3">
                <div className="w-2 h-8 bg-accent" />
                Selected Papers
              </h3>
              <div className="space-y-6">
                {CV_DATA.research.papers.slice(0, 10).map((paper, i) => (
                  <div key={i} className="group p-6 liquid-glass rounded-2xl hover:border-accent/20 transition-all duration-300">
                    <p className="text-gray-800 group-hover:text-black transition-colors">
                      {paper}
                    </p>
                  </div>
                ))}
                <details className="group">
                  <summary className="cursor-pointer text-accent font-bold list-none flex items-center gap-2 p-4 liquid-glass rounded-xl w-fit">
                    <ChevronRight className="group-open:rotate-90 transition-transform" size={20} />
                    View All Papers
                  </summary>
                  <div className="mt-6 space-y-4 pl-4 border-l-2 border-accent/20">
                    {CV_DATA.research.papers.slice(10).map((paper, i) => (
                      <div key={i} className="p-4 liquid-glass rounded-xl text-sm text-gray-600">
                        {paper}
                      </div>
                    ))}
                  </div>
                </details>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <h3 className="font-display text-2xl font-bold mb-8 flex items-center gap-3">
                  <div className="w-2 h-8 bg-accent" />
                  Books
                </h3>
                <div className="space-y-4">
                  {CV_DATA.research.books.map((book, i) => (
                    <div key={i} className="p-6 liquid-glass rounded-2xl hover:border-accent/30 transition-all duration-300">
                      {book}
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="font-display text-2xl font-bold mb-8 flex items-center gap-3">
                  <div className="w-2 h-8 bg-accent" />
                  Translations
                </h3>
                <div className="space-y-4">
                  {CV_DATA.research.translations.map((trans, i) => (
                    <div key={i} className="p-6 liquid-glass rounded-2xl hover:border-accent/30 transition-all duration-300">
                      {trans}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Lectures & Conferences */}
        <Section id="lectures" title="Lectures & Conferences" icon={Mic2}>
          <div className="space-y-12">
            <div>
              <h3 className="font-display text-xl font-bold mb-6 uppercase tracking-widest text-gray-400">Invited Lectures</h3>
              <div className="space-y-4">
                {CV_DATA.lectures.slice(0, 5).map((lec, i) => (
                  <div key={i} className="flex gap-4 items-start group p-4 liquid-glass rounded-xl hover:border-accent/20 transition-all duration-300">
                    <div className="w-1.5 h-1.5 bg-accent mt-2.5 flex-shrink-0 rounded-full" />
                    <p className="group-hover:translate-x-2 transition-transform duration-300">{lec}</p>
                  </div>
                ))}
                <details className="group">
                  <summary className="cursor-pointer text-accent font-bold list-none flex items-center gap-2 mt-4 p-4 liquid-glass rounded-xl w-fit">
                    <ChevronRight className="group-open:rotate-90 transition-transform" size={20} />
                    More Lectures
                  </summary>
                  <div className="mt-4 space-y-4 pl-4 border-l-2 border-accent/20">
                    {CV_DATA.lectures.slice(5).map((lec, i) => (
                      <div key={i} className="flex gap-4 items-start p-4 liquid-glass rounded-xl">
                        <div className="w-1.5 h-1.5 bg-gray-300 mt-2.5 flex-shrink-0 rounded-full" />
                        <p className="text-gray-600 text-sm">{lec}</p>
                      </div>
                    ))}
                  </div>
                </details>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl font-bold mb-6 uppercase tracking-widest text-gray-400">Conferences</h3>
              <div className="grid gap-4">
                {CV_DATA.conferences.map((conf, i) => (
                  <div key={i} className="p-6 liquid-glass rounded-2xl border-r-4 border-transparent hover:border-accent transition-all duration-300">
                    <p className="font-medium">{conf}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Section>

        {/* Footer */}
        <footer className="mt-24 pt-12 border-t border-black flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="font-display font-black text-2xl tracking-tighter">
            YONGSOO KIM <span className="text-accent">.</span>
          </div>
          <p className="text-sm text-gray-400 font-mono">
            © {new Date().getFullYear()} Yongsoo Kim. Built with BW-Orange Design System.
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="px-6 py-2 border border-black font-bold hover:bg-black hover:text-white transition-all"
          >
            BACK TO TOP
          </button>
        </footer>
      </main>
    </div>
  );
}
