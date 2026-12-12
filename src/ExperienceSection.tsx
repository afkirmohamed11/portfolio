import { Fragment } from 'react';
import { ArrowRight, Briefcase, Building2, Calendar, MapPin } from 'lucide-react';
import { PulseDot, Reveal, Rich, SectionHeader } from './components/ui';

const accents = {
  emerald: {
    text: 'text-emerald-400',
    node: 'border-emerald-400 shadow-emerald-500/40',
    dot: 'bg-emerald-400',
    chip: 'bg-emerald-950/40 border-emerald-500/25 text-emerald-300',
    logo: 'from-emerald-400 to-cyan-500',
  },
  cyan: {
    text: 'text-cyan-400',
    node: 'border-cyan-400 shadow-cyan-500/40',
    dot: 'bg-cyan-400',
    chip: 'bg-cyan-950/40 border-cyan-500/25 text-cyan-300',
    logo: 'from-cyan-400 to-blue-600',
  },
  sky: {
    text: 'text-sky-400',
    node: 'border-sky-400 shadow-sky-500/40',
    dot: 'bg-sky-400',
    chip: 'bg-sky-950/40 border-sky-500/25 text-sky-300',
    logo: 'from-sky-400 to-indigo-500',
  },
  indigo: {
    text: 'text-indigo-400',
    node: 'border-indigo-400 shadow-indigo-500/40',
    dot: 'bg-indigo-400',
    chip: 'bg-indigo-950/40 border-indigo-500/25 text-indigo-300',
    logo: 'from-indigo-400 to-purple-500',
  },
};

type Accent = (typeof accents)[keyof typeof accents];

interface Mission {
  client: string;
  duration: string;
  bullets: string[];
}

interface Job {
  role: string;
  company: string;
  product?: string;
  initials: string;
  location: string;
  period: string;
  current?: boolean;
  accent: keyof typeof accents;
  context?: string;
  flow?: string[];
  highlights?: { value: string; label: string }[];
  bullets?: string[];
  missions?: Mission[];
  stack: string[];
}

const jobs: Job[] = [
  {
    role: 'Data & AI Engineer',
    company: 'SuperLaab',
    product: 'SuperSakan',
    initials: 'SL',
    location: 'Remote',
    period: 'Oct 2026 – Present',
    current: true,
    accent: 'emerald',
    context:
      '**SuperSakan** is a real-estate platform for Morocco: listings from professionals, a price estimator, market statistics, a CRM for agencies and an AI assistant.',
    flow: ['8 scrapers', 'Clean · normalise · dedup', 'PostgreSQL', 'SQL analytics · LightGBM', 'FastAPI · AI agent', 'AWS'],
    highlights: [
      { value: '8', label: 'real-estate scrapers' },
      { value: '4', label: 'LightGBM models trained daily' },
      { value: '15%', label: 'median error on apartments' },
      { value: 'CI/CD', label: 'auto-deploy & rollback on AWS' },
    ],
    bullets: [
      'Built ==8 real-estate scrapers== (Avito, Mubawab, Agenz, …) and a **daily incremental pipeline**: cleaning, normalisation of cities, neighbourhoods and property types, **cross-portal deduplication** and import into **PostgreSQL**.',
      'Built a **SQL analytics layer** (price and price per m² by city and neighbourhood, trends, hard-to-sell listings) that feeds the market dashboards used by real-estate professionals.',
      'Daily training of ==4 LightGBM price models== (sale, long-term rental, holiday rental with seasonality, flat-sharing), with a ==15% median error== on apartments.',
      'Built a conversational **AI agent** (**LangGraph**, **Gemini**) that queries the market database **read-only** to search listings, estimate a property and draft new listings.',
      'Developed the **FastAPI** backend: Google and password authentication, CRM, administration and audit log.',
      'Deployed the API, the AI agent and the pipeline on **AWS**: Docker on **EC2**, PostgreSQL on **RDS** with read-only roles, private **S3** and **SES**; CI/CD with **GitHub Actions** (tests, then automatic deployment on every merge, with ==automatic rollback== of the agent).',
    ],
    stack: [
      'Python', 'SQL', 'PostgreSQL', 'LightGBM', 'scikit-learn', 'LangGraph', 'Gemini', 'FastAPI',
      'AWS EC2', 'AWS RDS', 'AWS S3', 'AWS SES', 'Docker', 'GitHub Actions', 'Git',
    ],
  },
  {
    role: 'Data Analytics Engineer',
    company: 'Yuri & Neil',
    initials: 'YN',
    location: 'Paris, France',
    period: 'Feb – Aug 2026',
    accent: 'cyan',
    context: 'Two client missions for **fashion retail & e-commerce** brands, from data centralisation to decision dashboards.',
    highlights: [
      { value: '800+', label: 'stores analysed' },
      { value: '−30%', label: 'BigQuery costs' },
      { value: '−60%', label: 'processing time' },
      { value: '+20%', label: 'revenue, backed by KPI dashboards' },
    ],
    missions: [
      {
        client: 'IKKS',
        duration: '3 months',
        bullets: [
          'Designed and industrialised sales / e-commerce ETL pipelines in **dbt** (**Medallion architecture**), orchestrated with **Kestra**.',
          'Built a **Google Maps** customer-review analysis pipeline across ==800+ stores==, delivered as an interactive **Looker Studio** dashboard.',
          'Built a **K-means** segmentation model in **BigQuery ML** that groups IKKS stores into ==4 clusters== (Premium, Urban, Core, Outlet) to structure network analysis and track store performance.',
          'Built advanced **Looker Studio** dashboards (sales, CRM, stock) for KPI tracking, contributing to a ==20% revenue increase==.',
          'Designed and built a conversational agent in **Gemini Enterprise** giving business teams natural-language access to ==25+ BigQuery tables== across ==3 business domains==.',
          'Optimised the data model and **BigQuery** queries (partitioning, clustering): ==−30% costs== and ==−60% processing time==.',
          'Built a **FinOps** dashboard to track the data platform’s costs.',
          'Took part in data governance and in defining business KPIs with the business teams and the Head of Data.',
        ],
      },
      {
        client: 'Mes Demoiselles Paris',
        duration: '3 months',
        bullets: [
          'Built and optimised an ingestion pipeline for sales / stock data from **Fastmag** with **Mage AI**.',
          'Developed and maintained **dbt** transformation pipelines: data models and data-quality tests.',
          'Automated the transformation pipelines with **Kestra** workflows.',
          'Built **Looker Studio** dashboards on store performance (top stores by revenue, best-selling products, …).',
          'Set up **CI/CD** and automated **Slack / Teams** alerts to monitor data-quality tests, detect anomalies and flag failing pipelines.',
        ],
      },
    ],
    stack: [
      'SQL', 'dbt', 'GCP', 'BigQuery', 'BigQuery ML', 'Airbyte', 'Mage AI', 'Looker Studio', 'Kestra',
      'Gemini Enterprise', 'Python', 'Cloud Run', 'Git', 'GitHub', 'Jira',
    ],
  },
  {
    role: 'AI Engineer & Data Scientist',
    company: 'Wasit',
    initials: 'W',
    location: 'Tallinn, Estonia',
    period: 'Feb – Jul 2025',
    accent: 'sky',
    highlights: [
      { value: '4s', label: 'average response time' },
      { value: '3', label: 'Azure Functions deployed' },
      { value: '10+', label: 'sources behind the RAG' },
    ],
    bullets: [
      'Designed and built a **serverless multi-agent system** that assists the company’s farmers over **WhatsApp**, with an average response time of ==4 seconds== per request.',
      'Built and deployed ==3 Azure Functions== for scalable, event-driven orchestration.',
      'Integrated a **RAG** pipeline that delivers personalised, contextual answers from ==10+ sources and documents==.',
      'Designed and managed a **PostgreSQL** schema for semantic search and for tracking ==3+ agricultural projects==.',
    ],
    stack: [
      'Python', 'Azure Functions', 'Azure OpenAI', 'LangChain', 'RAG', 'PostgreSQL', 'Azure Blob Storage',
      'Twilio', 'Langfuse', 'Git', 'GitHub',
    ],
  },
  {
    role: 'Data Engineer',
    company: 'Shiftbricks',
    initials: 'SB',
    location: 'Morocco',
    period: 'May – Sep 2024',
    accent: 'indigo',
    highlights: [
      { value: '80+', label: 'Arabic legal documents' },
      { value: '15+', label: 'fields extracted per document' },
      { value: 'OCR+LLM', label: 'Tesseract · EasyOCR · Cohere' },
    ],
    bullets: [
      'Designed a **Medallion-architecture** data pipeline that processes ==80+ Arabic legal documents==, with automatic extraction and structuring into JSON schemas.',
      'Used OCR (**Tesseract**, **EasyOCR**) and LLMs (**Cohere**) to automate the extraction of ==15+ fields / metadata== per document.',
      'Stored and managed metadata and embeddings in **MongoDB** to power AI applications.',
      'Automated processing with **Airflow** and built a **FARM** interface (FastAPI, React) used by experts for validation.',
      'Containerised everything with **Docker** for easy deployment and scalability.',
    ],
    stack: [
      'Python', 'MongoDB', 'Airflow', 'FastAPI', 'React', 'Docker', 'Tesseract', 'EasyOCR', 'Cohere', 'Git', 'GitLab',
    ],
  },
];

const highlightCols: Record<number, string> = {
  2: 'grid-cols-2',
  3: 'grid-cols-2 sm:grid-cols-3',
  4: 'grid-cols-2 lg:grid-cols-4',
};

function Bullets({ items, accent }: { items: string[]; accent: Accent }) {
  return (
    <ul className="space-y-3 text-slate-300 text-sm sm:text-[15px] leading-relaxed">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${accent.dot}`} />
          <span>
            <Rich text={item} accent={accent.text} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function JobCard({ job }: { job: Job }) {
  const a = accents[job.accent];

  const body = (
    <div className="p-6 sm:p-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
        <div className="flex items-start gap-4">
          <div
            className={`w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br ${a.logo} grid place-items-center font-bold text-slate-950 shadow-lg`}
          >
            {job.initials}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-xl sm:text-2xl font-bold text-slate-100">{job.role}</h3>
              {job.current && (
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-300">
                  <PulseDot /> Current
                </span>
              )}
            </div>
            <p className={`text-base sm:text-lg font-semibold ${a.text}`}>
              {job.company}
              {job.product && <span className="text-slate-400 font-medium"> · {job.product}</span>}
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-mono text-slate-400">
          <span className="flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-slate-800/70 px-3 py-1">
            <MapPin className={`w-3.5 h-3.5 ${a.text}`} /> {job.location}
          </span>
          <span className="flex items-center gap-1.5 rounded-md border border-slate-700/80 bg-slate-800/70 px-3 py-1">
            <Calendar className={`w-3.5 h-3.5 ${a.text}`} /> {job.period}
          </span>
        </div>
      </div>

      {/* Product / context */}
      {job.context && (
        <div className="mb-6 flex gap-3 rounded-xl border border-slate-800 bg-slate-900/60 p-4 text-sm sm:text-[15px] text-slate-300 leading-relaxed">
          <Building2 className={`w-5 h-5 shrink-0 mt-0.5 ${a.text}`} />
          <p>
            <Rich text={job.context} accent={a.text} />
          </p>
        </div>
      )}

      {/* Data flow */}
      {job.flow && (
        <div className="mb-6">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 mb-3">Data flow I built</p>
          <div className="flex flex-wrap items-center gap-2">
            {job.flow.map((step, i) => (
              <Fragment key={step}>
                <span className="rounded-lg border border-slate-700/80 bg-slate-900/80 px-3 py-1.5 font-mono text-xs sm:text-sm text-slate-200">
                  {step}
                </span>
                {i < job.flow!.length - 1 && <ArrowRight className={`w-4 h-4 ${a.text} opacity-70`} />}
              </Fragment>
            ))}
          </div>
        </div>
      )}

      {/* Key numbers */}
      {job.highlights && (
        <div className={`grid ${highlightCols[job.highlights.length] ?? 'grid-cols-2'} gap-3 mb-6`}>
          {job.highlights.map((h) => (
            <div key={h.label} className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
              <p className={`text-2xl sm:text-3xl font-extrabold tracking-tight ${a.text}`}>{h.value}</p>
              <p className="mt-1 text-xs text-slate-400 leading-snug">{h.label}</p>
            </div>
          ))}
        </div>
      )}

      {job.bullets && <Bullets items={job.bullets} accent={a} />}

      {job.missions && (
        <div className="space-y-4">
          {job.missions.map((m) => (
            <div
              key={m.client}
              className="rounded-xl border border-slate-800/90 bg-slate-900/50 p-5 sm:p-6 transition-colors hover:border-cyan-500/30"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="rounded border border-cyan-500/20 bg-cyan-500/10 px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-cyan-400">
                    Client
                  </span>
                  <h4 className="text-lg font-bold text-slate-100">{m.client}</h4>
                </div>
                <span className="rounded-full border border-slate-700 bg-slate-800/90 px-3 py-1 font-mono text-xs text-cyan-400">
                  {m.duration}
                </span>
              </div>
              <Bullets items={m.bullets} accent={a} />
            </div>
          ))}
        </div>
      )}

      {/* Stack */}
      <div className="mt-6 pt-5 border-t border-slate-800/80">
        <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-slate-500 mb-3">Stack</p>
        <div className="flex flex-wrap gap-2">
          {job.stack.map((tech) => (
            <span key={tech} className={`rounded-full border px-3 py-1 font-mono text-xs ${a.chip}`}>
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );

  if (job.current) {
    return (
      <div className="rounded-2xl p-px bg-gradient-to-r from-emerald-400/60 via-cyan-500/30 to-indigo-500/60 bg-[length:200%_200%] animate-gradient-x shadow-2xl shadow-emerald-500/10">
        <div className="spotlight rounded-[15px] bg-slate-950/95 backdrop-blur-xl">{body}</div>
      </div>
    );
  }
  return <div className="glass-card spotlight rounded-2xl">{body}</div>;
}

const ExperienceSection = () => (
  <section id="experience" className="py-24 relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionHeader
        icon={Briefcase}
        eyebrow="Career track"
        title="Work"
        highlight="Experience"
        subtitle="From proptech to fashion retail: pipelines, models and AI agents that run in production and feed real decisions."
      />

      <div className="relative">
        {/* Timeline rail */}
        <div className="absolute left-3 sm:left-5 top-3 bottom-3 w-px bg-gradient-to-b from-emerald-400/70 via-slate-700 to-transparent" />

        <div className="space-y-10">
          {jobs.map((job) => {
            const a = accents[job.accent];
            return (
              <Reveal key={job.company} className="relative pl-10 sm:pl-14">
                <div
                  className={`absolute left-3 sm:left-5 top-9 -translate-x-1/2 w-4 h-4 rounded-full bg-slate-950 border-2 ${a.node} shadow-lg grid place-items-center`}
                >
                  {job.current && <span className="absolute inset-0 rounded-full bg-emerald-400/60 animate-ping" />}
                  <span className={`w-1.5 h-1.5 rounded-full ${a.dot}`} />
                </div>
                <JobCard job={job} />
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default ExperienceSection;
