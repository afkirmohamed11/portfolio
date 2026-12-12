import { Fragment } from 'react';
import { DisclosureIcon, PulseDot, Reveal, Rich, SectionHeading } from './components/ui';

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
  context?: string;
  headline: string;
  flow?: string[];
  highlights: { value: string; label: string }[];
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
    period: 'Oct 2026 — Present',
    current: true,
    context:
      'SuperSakan is a real-estate platform for Morocco: listings from professionals, a price estimator, market statistics, a CRM for agencies and an AI assistant.',
    headline: 'Building the data & AI backbone of a real-estate platform, from scrapers to price models and an AI agent.',
    flow: ['8 scrapers', 'Clean · normalise · dedup', 'PostgreSQL', 'SQL analytics · LightGBM', 'FastAPI · AI agent', 'AWS'],
    highlights: [
      { value: '8', label: 'real-estate scrapers' },
      { value: '4', label: 'LightGBM models trained daily' },
      { value: '15%', label: 'median error on apartments' },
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
      'AWS (EC2, RDS, S3, SES)', 'Docker', 'GitHub Actions',
    ],
  },
  {
    role: 'Data Analytics Engineer',
    company: 'Yuri & Neil',
    initials: 'YN',
    location: 'Paris, France',
    period: 'Feb — Aug 2026',
    context: 'Two client missions for fashion retail & e-commerce brands, from data centralisation to decision dashboards.',
    headline: 'Turning retail and e-commerce data into decisions for IKKS and Mes Demoiselles Paris.',
    highlights: [
      { value: '800+', label: 'stores analysed' },
      { value: '−30%', label: 'BigQuery costs' },
      { value: '−60%', label: 'processing time' },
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
      'SQL', 'dbt', 'BigQuery', 'BigQuery ML', 'Airbyte', 'Mage AI', 'Kestra', 'Looker Studio', 'Gemini Enterprise',
      'Python', 'Cloud Run', 'Jira',
    ],
  },
  {
    role: 'AI Engineer & Data Scientist',
    company: 'Wasit',
    initials: 'W',
    location: 'Tallinn, Estonia',
    period: 'Feb — Jul 2025',
    headline: 'A serverless multi-agent assistant that answers farmers on WhatsApp in about 4 seconds.',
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
    stack: ['Python', 'Azure Functions', 'Azure OpenAI', 'LangChain', 'PostgreSQL', 'Blob Storage', 'Twilio', 'Langfuse'],
  },
  {
    role: 'Data Engineer',
    company: 'Shiftbricks',
    initials: 'SB',
    location: 'Morocco',
    period: 'May — Sep 2024',
    headline: 'Turning Arabic legal documents into structured, AI-ready data with OCR and LLMs.',
    highlights: [
      { value: '80+', label: 'Arabic legal documents' },
      { value: '15+', label: 'fields extracted per document' },
    ],
    bullets: [
      'Designed a **Medallion-architecture** data pipeline that processes ==80+ Arabic legal documents==, with automatic extraction and structuring into JSON schemas.',
      'Used OCR (**Tesseract**, **EasyOCR**) and LLMs (**Cohere**) to automate the extraction of ==15+ fields / metadata== per document.',
      'Stored and managed metadata and embeddings in **MongoDB** to power AI applications.',
      'Automated processing with **Airflow** and built a **FARM** interface (FastAPI, React) used by experts for validation.',
      'Containerised everything with **Docker** for easy deployment and scalability.',
    ],
    stack: ['Python', 'Airflow', 'MongoDB', 'Tesseract', 'EasyOCR', 'Cohere', 'FastAPI', 'React', 'Docker'],
  },
];

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-4">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[15px] sm:text-base leading-relaxed text-ink-muted">
          <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rotate-45 bg-accent-deep" />
          <span>
            <Rich text={item} />
          </span>
        </li>
      ))}
    </ul>
  );
}

function JobEntry({ job }: { job: Job }) {
  return (
    <article className="grid gap-10 border-t border-ink/15 py-12 sm:py-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      {/* Context column */}
      <div className="flex flex-col items-start">
        <div
          className={`mb-7 grid h-14 w-14 place-items-center rounded-2xl font-display text-lg font-bold ${
            job.current ? 'bg-ink text-accent' : 'bg-paper-deep text-ink'
          }`}
        >
          {job.initials}
        </div>
        <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-sm text-ink-muted">
          <span>{job.period}</span>
          {job.current && (
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-700">
              <PulseDot /> Current
            </span>
          )}
        </div>
        <h3 className="max-w-[19ch] font-display text-[1.9rem] sm:text-[clamp(1.9rem,3vw,2.5rem)] font-semibold leading-[1.1] tracking-[-0.035em]">
          {job.role}
        </h3>
        <p className="mt-3 text-lg font-semibold">
          {job.company}
          {job.product && <span className="font-medium text-ink-muted"> · {job.product}</span>}
        </p>
        <p className="mt-1 text-sm text-ink-muted">{job.location}</p>
        {job.context && <p className="mt-6 max-w-[44ch] text-ink-muted">{job.context}</p>}
        <ul className="mt-6 flex flex-wrap gap-2">
          {job.stack.map((tech) => (
            <li key={tech} className="rounded-full border border-ink/15 px-2.5 py-0.5 font-mono text-xs text-ink-muted">
              {tech}
            </li>
          ))}
        </ul>
      </div>

      {/* Contribution column */}
      <div className="pt-1">
        <h4 className="max-w-[28ch] font-display text-[1.6rem] sm:text-3xl font-semibold leading-[1.15] tracking-[-0.03em]">
          {job.headline}
        </h4>

        {job.flow && (
          <div className="mt-8 rounded-xl bg-ink p-5 text-cream">
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mist">Data flow</p>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-2.5">
              {job.flow.map((step, i, all) => (
                <Fragment key={step}>
                  <span className="rounded-md border border-white/15 bg-ink-soft px-2.5 py-1 font-mono text-xs sm:text-[13px]">
                    {step}
                  </span>
                  {i < all.length - 1 && (
                    <span aria-hidden="true" className="text-accent">
                      →
                    </span>
                  )}
                </Fragment>
              ))}
            </div>
          </div>
        )}

        <dl className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-3">
          {job.highlights.map((h) => (
            <div key={h.label} className="border-l-2 border-accent pl-4">
              <dt className="sr-only">{h.label}</dt>
              <dd className="font-display text-3xl font-semibold tracking-[-0.03em]">{h.value}</dd>
              <dd className="mt-1 text-sm leading-snug text-ink-muted">{h.label}</dd>
            </div>
          ))}
        </dl>

        <details open={job.current} className="group/details mt-8 rounded-xl bg-paper-deep px-5 py-4 sm:px-6">
          <summary className="flex min-h-[44px] cursor-pointer items-center justify-between gap-6 text-[15px] font-semibold hover:underline hover:underline-offset-4">
            Engineering contributions
            <DisclosureIcon />
          </summary>
          <div className="details-body pb-3 pt-4">
            {job.bullets && <Bullets items={job.bullets} />}
            {job.missions && (
              <div className="grid gap-8">
                {job.missions.map((m) => (
                  <div key={m.client}>
                    <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2 border-b border-ink/15 pb-2">
                      <h5 className="font-display text-xl font-semibold tracking-tight">
                        <span className="mr-2 font-mono text-xs font-medium uppercase tracking-[0.18em] text-accent-deep">
                          Client
                        </span>
                        {m.client}
                      </h5>
                      <span className="font-mono text-xs text-ink-muted">{m.duration}</span>
                    </div>
                    <Bullets items={m.bullets} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </details>
      </div>
    </article>
  );
}

const ExperienceSection = () => (
  <section id="experience" className="py-24 sm:py-32">
    <div className="wrap">
      <SectionHeading
        index="01"
        label="Experience"
        title="Professional experience"
        intro="From proptech to fashion retail: pipelines, models and AI agents running in production and feeding real decisions."
      />
      <div className="border-b border-ink/15">
        {jobs.map((job) => (
          <Reveal key={job.company}>
            <JobEntry job={job} />
          </Reveal>
        ))}
      </div>
    </div>
  </section>
);

export default ExperienceSection;
