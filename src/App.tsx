import {
  ArrowUp,
  ArrowUpRight,
  Award,
  BarChart3,
  Bot,
  BrainCircuit,
  Check,
  ChevronRight,
  Cloud,
  Code2,
  Copy,
  Database,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Send,
  Workflow,
  type LucideIcon,
} from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import ExperienceSection from './ExperienceSection';
import ProjectsSection from './ProjectsSection';
import { CountUp, PulseDot, Reveal, SectionHeader, Typewriter } from './components/ui';

// Import images
import dataScience365Logo from './images/365DataScience.png';
import awsLogo from './images/AWS.png';
import googleLogo from './images/Google.png';
import ibmLogo from './images/IBM.png';
import talendLogo from './images/Talend.png';
import profile from './images/profile.png';

const EMAIL = 'mohamedafkir078@gmail.com';
const GITHUB = 'https://github.com/afkirmohamed11';
const LINKEDIN = 'https://www.linkedin.com/in/mohamed-afkir-1bbb9729a';

const ROLES = ['Data Engineer', 'Analytics Engineer', 'Data & AI Engineer'] as const;

const navItems = [
  { href: '#about', text: 'About' },
  { href: '#experience', text: 'Experience' },
  { href: '#projects', text: 'Projects' },
  { href: '#skills', text: 'Skills' },
  { href: '#education', text: 'Education' },
  { href: '#certifications', text: 'Certifications' },
  { href: '#contact', text: 'Contact' },
];

const marqueeStack = [
  'Python', 'SQL', 'dbt', 'BigQuery', 'PostgreSQL', 'Airflow', 'Kestra', 'Kafka', 'Spark',
  'LightGBM', 'LangGraph', 'Gemini', 'FastAPI', 'Docker', 'Terraform', 'GitHub Actions',
  'AWS', 'GCP', 'Azure', 'Looker Studio', 'Power BI', 'Snowflake',
];

const impactStats = [
  { end: 800, suffix: '+', label: 'stores analysed', context: 'Google Maps reviews · IKKS' },
  { end: 60, prefix: '−', suffix: '%', label: 'BigQuery processing time', context: 'partitioning & clustering' },
  { end: 8, label: 'scrapers in production', context: 'daily incremental pipeline' },
  { end: 4, label: 'ML models trained daily', context: 'LightGBM price estimators' },
];

const skillColors = {
  cyan: { icon: 'text-cyan-400', chip: 'bg-cyan-950/40 border-cyan-500/25 text-cyan-300' },
  pink: { icon: 'text-pink-400', chip: 'bg-pink-950/40 border-pink-500/25 text-pink-300' },
  amber: { icon: 'text-amber-400', chip: 'bg-amber-950/40 border-amber-500/25 text-amber-300' },
  sky: { icon: 'text-sky-400', chip: 'bg-sky-950/40 border-sky-500/25 text-sky-300' },
  blue: { icon: 'text-blue-400', chip: 'bg-blue-950/40 border-blue-500/25 text-blue-300' },
  emerald: { icon: 'text-emerald-400', chip: 'bg-emerald-950/40 border-emerald-500/25 text-emerald-300' },
  purple: { icon: 'text-purple-400', chip: 'bg-purple-950/40 border-purple-500/25 text-purple-300' },
  indigo: { icon: 'text-indigo-400', chip: 'bg-indigo-950/40 border-indigo-500/25 text-indigo-300' },
};

const skillGroups: { title: string; icon: LucideIcon; color: keyof typeof skillColors; items: string[] }[] = [
  {
    title: 'Data Engineering',
    icon: Workflow,
    color: 'cyan',
    items: ['SQL', 'dbt', 'Airflow', 'Kestra', 'Mage AI', 'Airbyte', 'Spark', 'Kafka', 'Hadoop', 'Snowflake', 'Talend', 'Medallion'],
  },
  {
    title: 'AI & Machine Learning',
    icon: BrainCircuit,
    color: 'pink',
    items: ['LightGBM', 'scikit-learn', 'BigQuery ML', 'LangGraph', 'LangChain', 'Gemini', 'Azure OpenAI', 'RAG', 'AI Agents', 'Langfuse'],
  },
  {
    title: 'Amazon Web Services',
    icon: Cloud,
    color: 'amber',
    items: ['S3', 'Glue', 'Redshift', 'Lambda', 'Athena', 'IAM', 'EC2', 'RDS', 'SES'],
  },
  {
    title: 'Google Cloud',
    icon: Cloud,
    color: 'sky',
    items: ['BigQuery', 'Looker Studio', 'Dataflow', 'Pub/Sub', 'Cloud Storage', 'Compute Engine', 'Dataproc', 'Cloud Functions', 'Cloud Run'],
  },
  {
    title: 'Microsoft Azure',
    icon: Cloud,
    color: 'blue',
    items: ['Azure Functions', 'Blob Storage', 'Azure OpenAI', 'PostgreSQL'],
  },
  {
    title: 'Databases',
    icon: Database,
    color: 'emerald',
    items: ['PostgreSQL', 'MySQL', 'Oracle', 'MongoDB', 'Cassandra', 'PL/SQL'],
  },
  {
    title: 'Languages, APIs & DevOps',
    icon: Code2,
    color: 'purple',
    items: ['Python', 'Java', 'SQL', 'FastAPI', 'Docker', 'Terraform', 'GitHub Actions', 'Git', 'GitLab'],
  },
  {
    title: 'BI & Analytics',
    icon: BarChart3,
    color: 'indigo',
    items: ['Looker Studio', 'Power BI', 'DAX', 'Dataiku', 'KPI design', 'FinOps'],
  },
];

const education = [
  {
    period: '2025 – 2026',
    degree: "Master's in Data Science",
    school: 'Université Claude Bernard Lyon 1',
    description: 'Machine learning, statistical modelling, big data processing and enterprise data architecture.',
    place: 'Lyon, France',
    badge: 'Master 2',
    accent: { border: 'border-t-cyan-400', text: 'text-cyan-400' },
  },
  {
    period: '2022 – 2025',
    degree: 'Engineering Degree in Data Engineering',
    school: 'ENSA Al Hoceima',
    description: 'Distributed systems, databases, cloud computing, algorithms and software development.',
    place: 'Al Hoceima, Morocco',
    badge: 'State Engineer',
    accent: { border: 'border-t-sky-400', text: 'text-sky-400' },
  },
  {
    period: '2020 – 2022',
    degree: 'Integrated Preparatory Cycle',
    school: 'ENSA Al Hoceima',
    description: 'Intensive foundation in mathematics, physics, computer science and engineering principles.',
    place: 'Al Hoceima, Morocco',
    badge: 'Prep',
    accent: { border: 'border-t-indigo-400', text: 'text-indigo-400' },
  },
];

const certifications = [
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    logo: awsLogo,
    href: 'https://www.credly.com/badges/de5100d5-958e-49ca-982a-9d4f4ac4c24a/public_url',
    cta: 'Verify badge',
    hover: 'hover:border-amber-500/50',
  },
  {
    title: 'IBM Data Engineering Professional',
    issuer: 'IBM',
    logo: ibmLogo,
    href: 'https://www.coursera.org/account/accomplishments/professional-cert/R3VCTZT4H887',
    cta: 'Verify certificate',
    hover: 'hover:border-sky-500/50',
  },
  {
    title: 'Agile Project Management',
    issuer: 'Google',
    logo: googleLogo,
    href: 'https://www.coursera.org/account/accomplishments/verify/VU8WWTRDJQJN',
    cta: 'Verify certificate',
    hover: 'hover:border-indigo-500/50',
  },
  {
    title: 'NoSQL, Big Data & Spark',
    issuer: 'IBM Specialization',
    logo: ibmLogo,
    href: 'https://www.coursera.org/account/accomplishments/specialization/3BSMCBVP2D75',
    cta: 'Verify certificate',
    hover: 'hover:border-emerald-500/50',
  },
  {
    title: 'Advanced SQL for Data Engineering',
    issuer: '365 Data Science',
    logo: dataScience365Logo,
    href: 'https://learn.365datascience.com/certificates/CC-A4B7A0EC0F/',
    cta: 'Verify certificate',
    hover: 'hover:border-purple-500/50',
  },
  {
    title: 'Talend Data Integration Prep',
    issuer: 'Talend',
    logo: talendLogo,
    href: 'https://www.coursera.org/account/accomplishments/verify/D8AXDXHLPJ4L',
    cta: 'Verify certificate',
    hover: 'hover:border-rose-500/50',
  },
];

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);

  // Close the mobile menu on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        isMobileMenuOpen &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        setIsMobileMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isMobileMenuOpen]);

  // Scroll progress bar, compact navbar and active nav item
  useEffect(() => {
    const sections = navItems.map((item) => item.href.slice(1));
    const handleScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      }
      setScrolled(window.scrollY > 16);

      const scrollPosition = window.scrollY + 200;
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el && scrollPosition >= el.offsetTop && scrollPosition < el.offsetTop + el.offsetHeight) {
          setActiveSection(section);
          break;
        }
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Feed the cursor position to .spotlight cards
  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.('.spotlight') as HTMLElement | null;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      el.style.setProperty('--my', `${e.clientY - rect.top}px`);
    };
    document.addEventListener('pointermove', handleMove, { passive: true });
    return () => document.removeEventListener('pointermove', handleMove);
  }, []);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(EMAIL);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 selection:bg-cyan-500 selection:text-slate-950">
      {/* Scroll progress */}
      <div
        ref={progressRef}
        className="fixed top-0 left-0 right-0 h-0.5 z-[60] origin-left scale-x-0 bg-gradient-to-r from-cyan-400 via-sky-500 to-indigo-500"
      />

      {/* Fixed Glass Navbar */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled ? 'glass-nav shadow-lg shadow-black/30' : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex justify-between items-center transition-all duration-300 ${scrolled ? 'h-16' : 'h-20'}`}>
            {/* Brand Logo */}
            <a href="#about" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 via-sky-500 to-indigo-600 flex items-center justify-center font-bold text-slate-950 shadow-lg shadow-cyan-500/20 group-hover:rotate-6 group-hover:scale-105 transition-transform duration-300">
                MA
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-100 group-hover:text-cyan-400 transition-colors">
                Mohamed <span className="text-gradient">Afkir</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1 border border-slate-800/60 bg-slate-900/60 p-1.5 rounded-full backdrop-blur-md">
              {navItems.map((item) => {
                const isActive = activeSection === item.href.slice(1);
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-semibold shadow-md shadow-cyan-500/20'
                        : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/50'
                    }`}
                  >
                    {item.text}
                  </a>
                );
              })}
            </div>

            {/* Mobile menu button */}
            <button
              ref={buttonRef}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-100 focus:outline-none"
              aria-label="Toggle navigation"
              aria-expanded={isMobileMenuOpen}
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={isMobileMenuOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16M4 18h16'}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div ref={menuRef} className="lg:hidden bg-slate-900/95 border-b border-slate-800 backdrop-blur-xl px-4 pt-3 pb-6 space-y-1">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  activeSection === item.href.slice(1)
                    ? 'text-cyan-400 bg-slate-800/60'
                    : 'text-slate-300 hover:text-cyan-400 hover:bg-slate-800/60'
                }`}
              >
                {item.text}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section id="about" className="pt-32 pb-20 md:pt-40 md:pb-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-40 right-1/4 w-96 h-96 bg-indigo-500/10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col items-start">
              <Reveal>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2.5 px-3.5 py-1.5 mb-7 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-xs sm:text-sm font-medium hover:bg-emerald-500/15 transition-colors"
                >
                  <PulseDot />
                  Available immediately · France & Europe
                  <ChevronRight className="w-4 h-4" />
                </a>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="text-5xl sm:text-7xl font-extrabold text-slate-100 tracking-tight leading-[1.02]">
                  Mohamed{' '}
                  <span className="text-gradient bg-[length:200%_auto] animate-gradient-x">Afkir</span>
                </h1>
              </Reveal>

              <Reveal delay={160}>
                <p className="mt-5 h-9 sm:h-11 text-2xl sm:text-4xl font-semibold font-mono text-slate-200">
                  <span className="text-cyan-400">&gt;</span> <Typewriter words={ROLES} />
                </p>
              </Reveal>

              <Reveal delay={240}>
                <p className="mt-7 text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl">
                  I build <strong className="text-slate-100 font-semibold">robust data pipelines</strong>, model data and
                  ship <strong className="text-slate-100 font-semibold">data & AI products</strong> that turn raw data into
                  reliable decisions: from scrapers and Medallion pipelines to ML models, AI agents and decision dashboards,
                  across <strong className="text-slate-100 font-semibold">AWS, GCP and Azure</strong>.
                </p>
              </Reveal>

              <Reveal delay={320}>
                <div className="flex flex-wrap gap-4 mt-9 mb-10">
                  <a
                    href="#experience"
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-sky-500 to-blue-600 text-slate-950 font-bold text-base hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300 shadow-xl shadow-cyan-500/20 group"
                  >
                    See my work
                    <ChevronRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl border border-slate-700 bg-slate-900/70 text-slate-200 font-semibold text-base hover:border-cyan-500/50 hover:text-cyan-300 hover:-translate-y-0.5 transition-all duration-300 backdrop-blur-md"
                  >
                    <Send className="w-4 h-4 mr-2" />
                    Get in touch
                  </a>
                </div>
              </Reveal>

              <Reveal delay={400} className="w-full">
                <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-slate-400 pt-5 border-t border-slate-800/80 w-full">
                  <span className="text-xs uppercase tracking-[0.2em] font-mono text-slate-500">Connect</span>
                  <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 text-sm">
                    <Github className="w-5 h-5" /> GitHub
                  </a>
                  <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 text-sm">
                    <Linkedin className="w-5 h-5" /> LinkedIn
                  </a>
                  <a href={`mailto:${EMAIL}`} className="hover:text-cyan-400 transition-colors flex items-center gap-1.5 text-sm">
                    <Mail className="w-5 h-5" /> Email
                  </a>
                  <span className="flex items-center gap-1.5 text-sm text-slate-500">
                    <MapPin className="w-4 h-4" /> Mobile · France, Europe
                  </span>
                </div>
              </Reveal>
            </div>

            {/* Right Profile Card */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <Reveal delay={200} className="w-full max-w-sm">
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-tr from-cyan-500 via-sky-500 to-indigo-600 rounded-[2rem] blur-2xl opacity-40 group-hover:opacity-70 transition duration-700" />

                  <div className="relative glass-card p-3 rounded-[1.75rem]">
                    <div className="relative overflow-hidden rounded-2xl bg-slate-950">
                      <img
                        src={profile}
                        alt="Mohamed Afkir"
                        className="w-full h-[22rem] sm:h-[26rem] object-cover object-center group-hover:scale-[1.03] transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent" />
                      <div className="absolute bottom-3 left-3 right-3 flex items-center gap-3 rounded-xl border border-white/10 bg-slate-950/70 p-3 backdrop-blur-md">
                        <PulseDot />
                        <div className="min-w-0">
                          <p className="text-[10px] uppercase tracking-[0.2em] font-mono text-slate-400">Currently</p>
                          <p className="text-sm font-semibold text-slate-100 truncate">Data & AI Engineer @ SuperLaab</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-3 text-center">
                      <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800/80">
                        <p className="text-xl font-bold text-gradient">Multi-Cloud</p>
                        <p className="text-xs text-slate-400 font-medium">AWS · GCP · Azure</p>
                      </div>
                      <div className="p-3 bg-slate-900/80 rounded-xl border border-slate-800/80">
                        <p className="text-xl font-bold text-gradient-purple">AWS</p>
                        <p className="text-xs text-slate-400 font-medium">Certified Cloud Practitioner</p>
                      </div>
                    </div>
                  </div>

                  {/* Floating tech chips */}
                  <div className="hidden sm:flex absolute -left-12 top-12 items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-2 font-mono text-xs text-slate-200 shadow-xl backdrop-blur-md animate-float">
                    <Layers className="w-4 h-4 text-cyan-400" /> dbt · BigQuery
                  </div>
                  <div className="hidden sm:flex absolute -right-10 top-1/2 items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/90 px-3 py-2 font-mono text-xs text-slate-200 shadow-xl backdrop-blur-md animate-float [animation-delay:2s]">
                    <Bot className="w-4 h-4 text-pink-400" /> LangGraph · Gemini
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* TECH MARQUEE */}
      <section aria-label="Tech stack" className="py-6 bg-slate-900/40 border-y border-slate-800/80 backdrop-blur-md overflow-hidden">
        <div className="marquee-mask">
          <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
            {[...marqueeStack, ...marqueeStack].map((tech, i) => (
              <span
                key={`${tech}-${i}`}
                aria-hidden={i >= marqueeStack.length}
                className="mx-6 flex items-center gap-3 whitespace-nowrap font-mono text-sm sm:text-base text-slate-400 hover:text-cyan-300 transition-colors"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400/70" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* IMPACT NUMBERS */}
      <section aria-label="Impact" className="pt-20 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {impactStats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 90} className="h-full">
              <div className="glass-card spotlight h-full rounded-2xl p-5 sm:p-6">
                <p className="text-4xl sm:text-5xl font-extrabold tracking-tight text-gradient">
                  <CountUp end={stat.end} prefix={stat.prefix} suffix={stat.suffix} />
                </p>
                <p className="mt-2 text-sm sm:text-base font-semibold text-slate-200">{stat.label}</p>
                <p className="mt-1 text-xs font-mono text-slate-500">{stat.context}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <ExperienceSection />

      <ProjectsSection />

      {/* SKILLS SECTION */}
      <section id="skills" className="py-24 bg-slate-900/30 border-y border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            icon={Database}
            eyebrow="Technical matrix"
            title="Skills &"
            highlight="Technologies"
            subtitle="The Modern Data Stack end to end: ingestion, transformation, orchestration, ML, AI agents and BI, on three clouds."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {skillGroups.map((group, i) => {
              const c = skillColors[group.color];
              const Icon = group.icon;
              return (
                <Reveal key={group.title} delay={(i % 4) * 80} className="h-full">
                  <div className="glass-card spotlight h-full rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <Icon className={`w-6 h-6 ${c.icon}`} />
                      <h3 className="text-lg font-bold text-slate-100">{group.title}</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.items.map((item) => (
                        <span key={item} className={`px-2.5 py-1 rounded-lg border text-xs font-mono ${c.chip}`}>
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section id="education" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader icon={GraduationCap} eyebrow="Academic background" title="Education &" highlight="Degrees" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {education.map((edu, i) => (
              <Reveal key={edu.degree} delay={i * 100} className="h-full">
                <div className={`glass-card spotlight h-full p-6 rounded-2xl flex flex-col justify-between border-t-4 ${edu.accent.border}`}>
                  <div>
                    <span className={`text-xs font-mono uppercase tracking-widest block mb-2 ${edu.accent.text}`}>{edu.period}</span>
                    <h3 className="text-xl font-bold text-slate-100 mb-2">{edu.degree}</h3>
                    <p className="text-slate-300 font-medium mb-4">{edu.school}</p>
                    <p className="text-slate-400 text-sm leading-relaxed">{edu.description}</p>
                  </div>
                  <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400 font-mono">
                    <span>{edu.place}</span>
                    <span className={`font-semibold ${edu.accent.text}`}>{edu.badge}</span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS SECTION */}
      <section id="certifications" className="py-24 bg-slate-900/30 border-y border-slate-800/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader icon={Award} eyebrow="Verified credentials" title="Certifications &" highlight="Badges" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, i) => (
              <Reveal key={cert.title} delay={(i % 3) * 90} className="h-full">
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`glass-card spotlight group h-full p-6 rounded-2xl flex items-center gap-4 hover:-translate-y-1 ${cert.hover}`}
                >
                  <div className="w-16 h-16 rounded-xl bg-slate-950 p-2.5 border border-slate-800 flex-shrink-0 flex items-center justify-center">
                    <img src={cert.logo} alt={cert.issuer} loading="lazy" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-base font-bold text-slate-100 truncate">{cert.title}</h3>
                    <p className="text-xs text-slate-400 mb-2">{cert.issuer}</p>
                    <span className="inline-flex items-center text-xs font-semibold text-cyan-400 group-hover:text-cyan-300">
                      {cert.cta}
                      <ArrowUpRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-28 relative overflow-hidden">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[36rem] h-[36rem] bg-cyan-500/10 blur-[140px] rounded-full pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Reveal>
            <div className="rounded-3xl p-px bg-gradient-to-r from-cyan-500/60 via-indigo-500/40 to-emerald-400/60 bg-[length:200%_200%] animate-gradient-x shadow-2xl shadow-cyan-500/10">
              <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-slate-950/95 px-6 py-12 sm:px-14 sm:py-16 text-center">
                <div className="absolute inset-0 bg-grid pointer-events-none" />

                <div className="relative">
                  <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 mb-6 rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 text-sm font-medium">
                    <PulseDot /> Available immediately
                  </div>
                  <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-slate-100 mb-5">
                    Let's build your next <span className="text-gradient">data product</span>
                  </h2>
                  <p className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto mb-10">
                    Open to Data Engineer, Analytics Engineer and Data & AI Engineer roles, mobile across France and Europe.
                    Have a role or a project in mind? I'd love to hear about it.
                  </p>

                  <p className="text-[11px] uppercase tracking-[0.2em] font-mono text-slate-500 mb-2">Email</p>
                  <p className="text-lg sm:text-2xl font-mono font-bold text-slate-100 mb-8 break-all">{EMAIL}</p>

                  <div className="flex flex-col sm:flex-row gap-3 justify-center">
                    <button
                      onClick={handleCopyEmail}
                      className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold text-sm hover:brightness-110 hover:-translate-y-0.5 transition-all duration-300 shadow-lg shadow-cyan-500/20"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-4 h-4 mr-2" /> Email copied!
                        </>
                      ) : (
                        <>
                          <Copy className="w-4 h-4 mr-2" /> Copy email
                        </>
                      )}
                    </button>
                    <a
                      href={`mailto:${EMAIL}`}
                      className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-slate-200 font-semibold text-sm hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <Send className="w-4 h-4 mr-2 text-cyan-400" /> Send an email
                    </a>
                    <a
                      href={LINKEDIN}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500/50 text-slate-200 font-semibold text-sm hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <Linkedin className="w-4 h-4 mr-2 text-cyan-400" /> LinkedIn
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-10 bg-slate-950 border-t border-slate-900 text-slate-400 text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-bold text-slate-950 text-xs">
              MA
            </div>
            <div>
              <p className="font-semibold text-slate-200">Mohamed Afkir</p>
              <p className="text-xs font-mono text-slate-500">© {new Date().getFullYear()} · Built with React, TypeScript & Tailwind</p>
            </div>
          </div>

          <div className="flex items-center gap-5">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-cyan-400 transition-colors">
              <Github className="w-5 h-5" />
            </a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-cyan-400 transition-colors">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href={`mailto:${EMAIL}`} aria-label="Email" className="hover:text-cyan-400 transition-colors">
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="#about"
              aria-label="Back to top"
              className="ml-2 p-2 rounded-lg border border-slate-800 bg-slate-900 hover:border-cyan-500/50 hover:text-cyan-400 transition-colors"
            >
              <ArrowUp className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
