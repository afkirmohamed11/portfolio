import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import ExperienceSection from './ExperienceSection';
import ProjectsSection from './ProjectsSection';
import { CountUp, PulseDot, Reveal, SectionHeading } from './components/ui';

import awsLogo from './images/AWS.png';
import profile from './images/profile.png';

const EMAIL = 'mohamedafkir078@gmail.com';
const GITHUB = 'https://github.com/afkirmohamed11';
const LINKEDIN = 'https://www.linkedin.com/in/mohamed-afkir-1bbb9729a';
const AWS_BADGE = 'https://www.credly.com/badges/de5100d5-958e-49ca-982a-9d4f4ac4c24a/public_url';

const navItems = [
  { id: 'experience', text: 'Experience' },
  { id: 'projects', text: 'Projects' },
  { id: 'skills', text: 'Skills' },
  { id: 'about', text: 'About' },
  { id: 'contact', text: 'Contact' },
];

const impactStats = [
  { end: 800, suffix: '+', label: 'stores analysed', context: 'Google Maps reviews · IKKS' },
  { end: 60, prefix: '−', suffix: '%', label: 'BigQuery processing time', context: 'partitioning & clustering' },
  { end: 8, label: 'scrapers in production', context: 'daily incremental pipeline' },
  { end: 4, label: 'ML models trained daily', context: 'LightGBM price estimators' },
];

const skillGroups: { title: string; purpose: string; items: string[]; more?: string }[] = [
  {
    title: 'Ingest & orchestrate',
    purpose: 'Getting data in, on time, every time.',
    items: ['Python', 'Airflow', 'Kestra', 'Mage AI', 'Airbyte', 'Kafka', 'Web scraping', 'Talend'],
  },
  {
    title: 'Transform & model',
    purpose: 'Clean, tested models the business can trust.',
    items: ['SQL', 'dbt', 'BigQuery', 'Spark', 'Snowflake', 'Medallion', 'Hadoop', 'PL/SQL'],
  },
  {
    title: 'Machine learning & AI',
    purpose: 'Models and agents that run in production.',
    items: ['LightGBM', 'scikit-learn', 'BigQuery ML', 'LangGraph', 'LangChain', 'Gemini', 'Azure OpenAI', 'RAG', 'Langfuse'],
  },
  {
    title: 'Store, build & serve',
    purpose: 'Databases and APIs behind the products.',
    items: ['PostgreSQL', 'MySQL', 'Oracle', 'MongoDB', 'Cassandra', 'FastAPI', 'Java'],
  },
  {
    title: 'Cloud & DevOps',
    purpose: 'Shipping it reliably on three clouds.',
    items: ['AWS', 'GCP', 'Azure', 'Docker', 'Terraform', 'GitHub Actions', 'Git · GitLab'],
    more:
      'AWS: S3, Glue, Redshift, Lambda, Athena, IAM, EC2, RDS, SES · GCP: BigQuery, Dataflow, Pub/Sub, Cloud Storage, Compute Engine, Dataproc, Cloud Functions, Cloud Run · Azure: Functions, Blob Storage, OpenAI.',
  },
  {
    title: 'Analyse & visualise',
    purpose: 'Putting the numbers in front of decision-makers.',
    items: ['Looker Studio', 'Power BI', 'DAX', 'Dataiku', 'KPI design', 'FinOps'],
  },
];

const certifications = [
  { status: 'Certified', title: 'AWS Certified Cloud Practitioner', issuer: 'Amazon Web Services', href: AWS_BADGE, cta: 'Verify badge' },
  {
    status: 'Professional certificate',
    title: 'IBM Data Engineering',
    issuer: 'IBM · Coursera',
    href: 'https://www.coursera.org/account/accomplishments/professional-cert/R3VCTZT4H887',
    cta: 'Verify certificate',
  },
  {
    status: 'Specialization',
    title: 'NoSQL, Big Data & Spark',
    issuer: 'IBM · Coursera',
    href: 'https://www.coursera.org/account/accomplishments/specialization/3BSMCBVP2D75',
    cta: 'Verify certificate',
  },
  {
    status: 'Certificate',
    title: 'Agile Project Management',
    issuer: 'Google · Coursera',
    href: 'https://www.coursera.org/account/accomplishments/verify/VU8WWTRDJQJN',
    cta: 'Verify certificate',
  },
  {
    status: 'Certificate',
    title: 'Advanced SQL for Data Engineering',
    issuer: '365 Data Science',
    href: 'https://learn.365datascience.com/certificates/CC-A4B7A0EC0F/',
    cta: 'Verify certificate',
  },
  {
    status: 'Certificate',
    title: 'Talend Data Integration',
    issuer: 'Talend · Coursera',
    href: 'https://www.coursera.org/account/accomplishments/verify/D8AXDXHLPJ4L',
    cta: 'Verify certificate',
  },
];

const education = [
  {
    period: '2025 — 2026',
    degree: "Master's in Data Science",
    school: 'Université Claude Bernard Lyon 1',
    place: 'Lyon, France',
  },
  {
    period: '2020 — 2025',
    degree: 'Engineering degree in Data Engineering',
    school: 'École Nationale des Sciences Appliquées (ENSA)',
    place: 'Al Hoceima, Morocco',
  },
];

const languages = [
  { name: 'Arabic', level: 'native' },
  { name: 'Tamazight', level: 'native' },
  { name: 'French', level: 'fluent' },
  { name: 'English', level: 'professional' },
  { name: 'Spanish', level: 'elementary' },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [active, setActive] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  // Close the mobile menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [menuOpen]);

  // Header shadow + current section in the nav
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      const y = window.scrollY + 160;
      let current = '';
      for (const { id } of navItems) {
        const el = document.getElementById(id);
        if (el && y >= el.offsetTop) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      <a
        href="#main"
        className="fixed left-5 top-3 z-[100] -translate-y-[180%] rounded bg-ink px-5 py-3 text-cream focus:translate-y-0"
      >
        Skip to content
      </a>

      {/* HEADER */}
      <header
        ref={headerRef}
        className={`sticky top-0 z-40 bg-paper/95 backdrop-blur-md transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_1px_0_rgba(20,35,59,0.12)]' : ''
        }`}
      >
        <div className="wrap flex h-[76px] items-center justify-between gap-8 lg:h-[88px]">
          <a href="#home" className="flex shrink-0 items-center gap-3 text-[15px] font-bold" onClick={() => setMenuOpen(false)}>
            <span className="relative grid h-11 w-11 place-items-center rounded-xl bg-ink font-display text-sm font-bold text-cream">
              MA
              <span className="absolute -bottom-1 -right-1 h-3.5 w-3.5 rounded-full border-[3px] border-paper bg-accent" />
            </span>
            Mohamed Afkir
          </a>

          <nav aria-label="Main" className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={active === item.id ? 'true' : undefined}
                className={`relative inline-flex min-h-[44px] items-center text-sm font-semibold after:absolute after:inset-x-0 after:bottom-1.5 after:h-[3px] after:origin-left after:rounded-full after:bg-current after:transition-transform after:duration-200 hover:after:scale-x-100 ${
                  active === item.id ? 'after:scale-x-100' : 'after:scale-x-0'
                }`}
              >
                {item.text}
              </a>
            ))}
            <a href={`mailto:${EMAIL}`} className="btn-primary group min-h-[44px] px-5 text-[13px]">
              Let's talk <span aria-hidden="true" className="nudge">→</span>
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="inline-flex min-h-[44px] items-center gap-3 rounded-lg bg-paper-deep px-4 text-sm font-semibold md:hidden"
          >
            Menu
            <span aria-hidden="true" className="grid w-5 gap-[5px]">
              <span className={`block h-0.5 w-5 bg-current transition-transform ${menuOpen ? 'translate-y-[3.5px] rotate-45' : ''}`} />
              <span className={`block h-0.5 w-5 bg-current transition-transform ${menuOpen ? '-translate-y-[3.5px] -rotate-45' : ''}`} />
            </span>
          </button>
        </div>

        {menuOpen && (
          <nav id="mobile-menu" aria-label="Mobile" className="wrap animate-arrive pb-6 md:hidden">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[48px] items-center border-b border-ink/10 text-base font-semibold"
              >
                {item.text}
              </a>
            ))}
            <a href={`mailto:${EMAIL}`} className="btn-primary mt-5 w-full">
              Let's talk →
            </a>
          </nav>
        )}
      </header>

      <main id="main">
        {/* HERO */}
        <section id="home" className="wrap grid gap-x-20 gap-y-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-[1.3fr_0.9fr] lg:pb-24 lg:pt-20">
          <div className="flex flex-col">
            <p className="mb-8 inline-flex w-fit animate-arrive items-center gap-2.5 rounded-full bg-paper-deep px-3.5 py-1.5 text-sm font-semibold">
              <PulseDot /> Available immediately
            </p>

            <h1 className="font-display text-[clamp(4rem,16vw,6.5rem)] font-semibold leading-[0.92] tracking-[-0.06em] lg:text-[clamp(6rem,9.6vw,9rem)]">
              <span className="block animate-arrive">Mohamed</span>
              <span className="block animate-arrive pl-[0.5em] [animation-delay:70ms]">
                Afkir<span className="text-accent">.</span>
              </span>
            </h1>

            <p className="mt-8 animate-arrive font-display text-2xl font-semibold tracking-[-0.02em] [animation-delay:120ms] sm:text-[1.75rem]">
              Data & AI Engineer
            </p>
            <p className="mt-4 max-w-xl animate-arrive text-lg leading-relaxed text-ink-muted [animation-delay:150ms]">
              I build robust data pipelines, model data and ship data & AI products that turn raw data into reliable
              decisions: from scrapers and Medallion pipelines to ML models, AI agents and dashboards.
            </p>

            <div className="mt-9 flex animate-arrive flex-wrap gap-3 [animation-delay:190ms]">
              <a href="#experience" className="btn-primary group">
                Explore my experience <span aria-hidden="true" className="nudge">↘</span>
              </a>
              <a href="#contact" className="btn-outline">
                Get in touch
              </a>
            </div>

            <div className="mt-10 flex animate-arrive flex-wrap items-center gap-x-8 gap-y-3 text-sm text-ink-muted [animation-delay:230ms] lg:mt-auto lg:pt-12">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4" /> Based in France · mobile across Europe
              </span>
              <a href={AWS_BADGE} target="_blank" rel="noopener noreferrer" className="group link-underline inline-flex items-center gap-2 hover:text-ink">
                AWS Certified Cloud Practitioner <span aria-hidden="true" className="nudge">↗</span>
              </a>
            </div>
          </div>

          {/* Portrait */}
          <div className="relative w-[min(88%,420px)] animate-arrive justify-self-center self-center [animation-delay:100ms] lg:justify-self-end">
            <div aria-hidden="true" className="absolute inset-0 translate-x-4 translate-y-4 rounded-[28px] bg-ink sm:translate-x-5 sm:translate-y-5" />
            <div className="group relative overflow-hidden rounded-[28px] bg-paper-deep">
              <img
                src={profile}
                alt="Portrait of Mohamed Afkir"
                width={807}
                height={865}
                className="aspect-[807/865] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-x-3 bottom-3 grid grid-cols-3 overflow-hidden rounded-2xl bg-ink/95 text-cream backdrop-blur transition-all duration-500 [@media(hover:hover)]:translate-y-[calc(100%+1rem)] [@media(hover:hover)]:opacity-0 group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100">
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid h-14 place-items-center hover:bg-ink-soft">
                  <Github className="h-5 w-5" />
                </a>
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid h-14 place-items-center hover:bg-ink-soft">
                  <Linkedin className="h-5 w-5" />
                </a>
                <a href={`mailto:${EMAIL}`} aria-label="Email" className="grid h-14 place-items-center hover:bg-ink-soft">
                  <Mail className="h-5 w-5" />
                </a>
              </div>
            </div>
            <a
              href="#experience"
              className="absolute -left-4 top-7 -rotate-6 rounded-lg bg-accent px-3 py-2 font-mono text-xs font-semibold text-ink shadow-lg shadow-ink/20 transition-transform hover:-rotate-3 sm:-left-8"
            >
              Currently @ SuperLaab
            </a>
          </div>
        </section>

        {/* IMPACT NUMBERS */}
        <section aria-label="Impact in numbers" className="wrap">
          <div className="grid grid-cols-2 gap-px border-y border-ink/15 bg-ink/15 lg:grid-cols-4">
            {impactStats.map((stat, i) => (
              <div key={stat.label} className="bg-paper px-1 py-8 sm:px-6 sm:py-10">
                <Reveal delay={i * 80}>
                  <p className="font-display text-5xl font-semibold tracking-[-0.045em] sm:text-6xl">
                    <CountUp end={stat.end} prefix={stat.prefix} suffix={stat.suffix} />
                  </p>
                  <p className="mt-3 font-semibold">{stat.label}</p>
                  <p className="mt-1 font-mono text-xs text-ink-muted">{stat.context}</p>
                </Reveal>
              </div>
            ))}
          </div>
        </section>

        <ExperienceSection />

        <ProjectsSection />

        {/* SKILLS */}
        <section id="skills" className="bg-paper-deep py-24 sm:py-32">
          <div className="wrap">
            <SectionHeading index="03" label="Skills" title="Technical expertise" intro="Grouped by what each tool does for the data, from the first ingestion to the last dashboard." />

            <div className="grid gap-16 lg:grid-cols-[minmax(0,2.2fr)_minmax(260px,1fr)] lg:gap-20">
              <div className="grid gap-14 sm:grid-cols-2 sm:gap-x-12">
                {skillGroups.map((group, i) => (
                  <Reveal key={group.title} delay={(i % 2) * 80}>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.03em] sm:text-[1.75rem]">{group.title}</h3>
                    <p className="mt-2 text-ink-muted">{group.purpose}</p>
                    <ul className="mt-6 grid grid-cols-2 gap-x-6 gap-y-3">
                      {group.items.map((item) => (
                        <li key={item} className="flex items-center gap-3 text-[15px]">
                          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rotate-45 bg-ink" />
                          {item}
                        </li>
                      ))}
                    </ul>
                    {group.more && <p className="mt-5 text-sm leading-[1.8] text-ink-muted">{group.more}</p>}
                  </Reveal>
                ))}
              </div>

              {/* Certifications */}
              <Reveal className="lg:sticky lg:top-28 lg:self-start">
                <aside id="certifications" className="rounded-2xl bg-paper p-7 sm:p-8">
                  <img src={awsLogo} alt="" className="mb-6 h-12 w-auto" />
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.03em]">Certifications</h3>
                  <ul className="mt-2 divide-y divide-ink/10">
                    {certifications.map((cert) => (
                      <li key={cert.title} className="py-5">
                        <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-accent-deep">
                          {cert.status}
                        </span>
                        <h4 className="mt-1.5 text-[17px] font-semibold leading-snug">{cert.title}</h4>
                        <p className="mt-0.5 text-sm text-ink-muted">{cert.issuer}</p>
                        <a
                          href={cert.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group link-underline mt-1 inline-flex min-h-[40px] items-center gap-2 text-sm font-semibold"
                        >
                          {cert.cta} <span aria-hidden="true" className="nudge">↗</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </aside>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ABOUT + EDUCATION */}
        <section id="about" className="py-24 sm:py-32">
          <div className="wrap grid gap-16 lg:grid-cols-[1.25fr_1fr] lg:gap-28">
            <div>
              <SectionHeading index="04" label="About" title="About me" className="mb-10" />
              <Reveal>
                <div className="grid max-w-[54ch] gap-6 text-lg leading-[1.7] text-ink-muted">
                  <p>
                    I'm a <strong className="font-semibold text-ink">Data Engineer</strong> with a focus on the Modern Data
                    Stack and AI. I design robust pipelines, model data and build data & AI products that turn raw data into
                    decisions people can rely on.
                  </p>
                  <p>
                    I've done it for retail and e-commerce clients, from centralising the data to the dashboards the business
                    uses every day. Today I'm building <strong className="font-semibold text-ink">SuperSakan</strong>'s data
                    platform: scrapers, price models and an AI agent, all running on AWS.
                  </p>
                  <p>Away from the keyboard: novels and essays, football, and a steady stream of tech news.</p>
                </div>
                <ul className="mt-9 flex flex-wrap gap-2">
                  {languages.map((lang) => (
                    <li key={lang.name} className="rounded-full border border-ink/15 px-3 py-1 text-sm">
                      <span className="font-semibold">{lang.name}</span> <span className="text-ink-muted">· {lang.level}</span>
                    </li>
                  ))}
                </ul>
                <a href="#contact" className="group link-underline mt-9 inline-flex min-h-[44px] items-center gap-3 text-[15px] font-semibold">
                  Let's work together <span aria-hidden="true" className="nudge">→</span>
                </a>
              </Reveal>
            </div>

            <Reveal delay={100} className="lg:pt-[9.5rem]">
              <h3 className="mb-8 font-display text-[1.75rem] font-semibold tracking-[-0.03em]">Education</h3>
              <ol className="border-t border-ink/15">
                {education.map((edu) => (
                  <li key={edu.degree} className="flex gap-5 border-b border-ink/15 py-7">
                    <span aria-hidden="true" className="mt-1 grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-paper-deep font-display text-sm font-bold">
                      {edu.degree.startsWith('Master') ? 'M2' : 'Eng'}
                    </span>
                    <div>
                      <p className="font-mono text-sm text-ink-muted">{edu.period}</p>
                      <h4 className="mt-2 font-display text-xl font-semibold leading-snug tracking-[-0.02em] sm:text-[1.35rem]">{edu.degree}</h4>
                      <p className="mt-2">{edu.school}</p>
                      <p className="text-sm text-ink-muted">{edu.place}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="bg-ink py-24 text-cream sm:py-32 [color-scheme:dark]">
          <div className="wrap grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
            <Reveal>
              <p className="mb-5 flex items-center gap-3 font-mono text-xs uppercase tracking-[0.18em] text-mist sm:text-sm">
                <span className="text-accent">05</span>
                <span className="h-px w-10 bg-mist/40" />
                Contact
              </p>
              <h2 className="font-display text-[clamp(2.75rem,8vw,5rem)] font-semibold leading-[0.98] tracking-[-0.045em]">
                Let's build something reliable<span className="text-accent">.</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-mist">
                Open to Data Engineer, Analytics Engineer and Data & AI Engineer roles. Available immediately, mobile across
                France and Europe.
              </p>
            </Reveal>

            <Reveal delay={100} className="flex flex-col items-start">
              <a
                href={`mailto:${EMAIL}`}
                className="link-underline font-display text-[clamp(1.15rem,2.2vw,1.85rem)] font-semibold tracking-[-0.02em] [overflow-wrap:anywhere]"
              >
                {EMAIL}
              </a>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={`mailto:${EMAIL}`} className="btn-accent group">
                  Write me an email <span aria-hidden="true" className="nudge">→</span>
                </a>
                <button type="button" onClick={copyEmail} className="btn-outline-light">
                  {copied ? 'Copied ✓' : 'Copy email'}
                </button>
              </div>
              <div className="mt-9 flex flex-wrap gap-6 text-[15px]">
                <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-[44px] items-center gap-2.5 hover:underline hover:underline-offset-4">
                  <Linkedin className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" /> LinkedIn
                </a>
                <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="group inline-flex min-h-[44px] items-center gap-2.5 hover:underline hover:underline-offset-4">
                  <Github className="h-5 w-5 transition-transform group-hover:-translate-y-0.5" /> GitHub
                </a>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="wrap flex flex-wrap items-center justify-between gap-6 py-7 text-sm">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-ink font-display text-xs font-bold text-cream">MA</span>
          <span>© {new Date().getFullYear()} Mohamed Afkir</span>
        </div>
        <a href="#home" className="group inline-flex min-h-[44px] items-center gap-2 hover:underline hover:underline-offset-4">
          Back to top <span aria-hidden="true" className="inline-block transition-transform group-hover:-translate-y-0.5">↑</span>
        </a>
      </footer>
    </>
  );
}

export default App;
