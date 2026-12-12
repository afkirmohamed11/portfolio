import { Fragment } from "react";
import { DisclosureIcon, Reveal, SectionHeading } from "./components/ui";

// Import images
import img1 from "./images/1.jpeg";
import img4 from "./images/4.png";
import img6 from "./images/6.png";
import img9 from "./images/9.png";
import img10 from "./images/10.png";

interface Project {
  name: string;
  category: string;
  description: string;
  tools: string[];
  github_link: string;
  image?: string;
  /** Architecture drawn as columns of boxes, used when there is no screenshot */
  diagram?: string[][];
}

const featured: Project[] = [
  {
    name: "Xtelecom hybrid support assistant",
    category: "AI · RAG + SQL",
    description:
      "A customer-support assistant that routes each question to the right source: structured SQL data for plans, usage and billing, or vector search over FAQs and policies. Answers are generated with Google Vertex AI, served through FastAPI and traced with Langfuse.",
    tools: ["Python", "FastAPI", "Vertex AI", "RAG", "Vector DB", "SQL", "LangChain", "Langfuse"],
    github_link: "https://github.com/afkirmohamed11/XtelecomBot",
    diagram: [
      ["Customer question"],
      ["FastAPI", "LLM router"],
      ["SQL · plans & billing", "Vector DB · FAQs & policies"],
      ["Vertex AI answer"],
      ["Langfuse tracing"],
    ],
  },
  {
    name: "Real-time rental streaming pipeline",
    category: "Data engineering · Streaming",
    description:
      "An end-to-end real-time pipeline for Moroccan rental listings: data leaves PostgreSQL, streams through Apache Kafka into Amazon S3, and is catalogued with AWS Glue for SQL analysis in Athena. All infrastructure is provisioned as code with Terraform.",
    tools: ["Python", "Apache Kafka", "Terraform", "PostgreSQL", "AWS S3", "AWS Glue", "Amazon Athena"],
    github_link: "https://github.com/afkirmohamed11/Kafka_Rental_Streaming_Data_Pipeline.git",
    image: img4,
  },
  {
    name: "Rental price prediction engine",
    category: "Machine learning",
    description:
      "An ML system that predicts apartment prices across 10 Moroccan cities: a BeautifulSoup scraping pipeline, careful preprocessing, and a comparison of Gradient Boosting, Random Forest and Lasso regressors.",
    tools: ["Python", "BeautifulSoup", "Gradient Boosting", "Random Forest", "scikit-learn"],
    github_link: "https://github.com/afkirmohamed11/RentalHousingPricePrediction.git",
    image: img1,
  },
];

const more: Project[] = [
  {
    name: "Airflow data warehouse ETL",
    category: "Data engineering",
    description:
      "An Apache Airflow DAG that extracts from a MySQL staging area, transforms timestamps and loads idempotently into a PostgreSQL data warehouse.",
    tools: ["Airflow", "MySQL", "PostgreSQL", "Docker"],
    github_link: "https://github.com/afkirmohamed11/Airflow_ETL.git",
    image: img6,
  },
  {
    name: "Sales performance tracker",
    category: "BI · Power BI",
    description:
      "A Power BI dashboard on revenue KPIs, ordered vs invoiced quantities and quarterly profitability, built on Power Query and a DAX calendar model.",
    tools: ["Power BI", "DAX", "Power Query"],
    github_link: "https://github.com/afkirmohamed11/SalesPerformanceTracker.git",
    image: img9,
  },
  {
    name: "Customer feedback insights",
    category: "BI · Analytics",
    description:
      "A customer-intelligence dashboard on Google Forms feedback, with DAX satisfaction benchmarks, trends and dynamic parameter filters.",
    tools: ["Power BI", "DAX", "Google Forms"],
    github_link: "https://github.com/afkirmohamed11/CustomerFeedback-Insights.git",
    image: img10,
  },
];

function Diagram({ columns }: { columns: string[][] }) {
  return (
    <div className="relative overflow-hidden rounded-xl bg-ink-soft px-5 py-8 ring-1 ring-white/10 sm:px-8 sm:py-12">
      <div aria-hidden="true" className="dots-dark absolute inset-0" />
      <div className="relative flex flex-col gap-3 md:flex-row md:items-center md:gap-2">
        {columns.map((column, i) => (
          <Fragment key={column.join()}>
            <div className="flex flex-col gap-2 md:flex-1">
              {column.map((box) => (
                <div
                  key={box}
                  className="rounded-lg border border-white/15 bg-ink/80 px-3 py-3 text-center font-mono text-xs text-cream sm:text-[13px]"
                >
                  {box}
                </div>
              ))}
            </div>
            {i < columns.length - 1 && (
              <span aria-hidden="true" className="self-center text-accent md:shrink-0">
                <span className="md:hidden">↓</span>
                <span className="hidden md:inline">→</span>
              </span>
            )}
          </Fragment>
        ))}
      </div>
      <p className="relative mt-8 font-mono text-[11px] uppercase tracking-[0.18em] text-mist">Architecture overview</p>
    </div>
  );
}

const ProjectsSection = () => (
  <section id="projects" className="bg-ink py-24 text-cream sm:py-32 [color-scheme:dark]">
    <div className="wrap">
      <SectionHeading
        dark
        index="02"
        label="Projects"
        title="Selected work"
        intro="Open-source builds where I explore streaming, orchestration, machine learning and LLM apps end to end."
      />

      <div className="grid gap-24 sm:gap-32">
        {featured.map((project) => (
          <Reveal key={project.name}>
            <article className="grid gap-8 lg:grid-cols-[minmax(230px,0.75fr)_2fr] lg:gap-14">
              <div className="lg:sticky lg:top-28 lg:self-start">
                <p className="mb-4 font-mono text-xs uppercase tracking-[0.18em] text-accent">{project.category}</p>
                <h3 className="font-display text-[2rem] font-semibold leading-[1.07] tracking-[-0.04em] sm:text-[2.6rem]">
                  {project.name}
                </h3>
                <p className="mt-6 text-sm leading-[1.9] text-mist">{project.tools.join(" / ")}</p>
                <a
                  href={project.github_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group link-underline mt-6 inline-flex min-h-[44px] items-center gap-3 text-[15px] font-semibold"
                >
                  View repository <span aria-hidden="true" className="nudge">↗</span>
                </a>
              </div>

              <div className="min-w-0">
                {project.image ? (
                  <a href={project.image} target="_blank" rel="noopener noreferrer" className="block cursor-zoom-in">
                    <img
                      src={project.image}
                      alt={`${project.name}: architecture / screenshot`}
                      loading="lazy"
                      className="w-full rounded-xl bg-cream ring-1 ring-white/10 transition-transform duration-300 hover:-translate-y-1"
                    />
                  </a>
                ) : (
                  project.diagram && <Diagram columns={project.diagram} />
                )}
                <p className="mt-8 max-w-3xl text-[17px] leading-[1.75] text-cream/90">{project.description}</p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal>
        <details className="group/details mt-24 rounded-xl bg-ink-soft px-5 py-5 sm:mt-28 sm:px-8 sm:py-6">
          <summary className="flex min-h-[44px] cursor-pointer items-center justify-between gap-6 text-lg font-semibold hover:underline hover:underline-offset-4">
            More projects ({more.length})
            <DisclosureIcon />
          </summary>
          <div className="details-body grid gap-12 pb-4 pt-8 md:grid-cols-3 md:gap-10">
            {more.map((project) => (
              <article key={project.name} className="flex flex-col">
                {project.image && (
                  <img
                    src={project.image}
                    alt={project.name}
                    loading="lazy"
                    className="mb-6 aspect-video w-full rounded-lg bg-cream object-cover object-top ring-1 ring-white/10"
                  />
                )}
                <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-accent">{project.category}</p>
                <h3 className="font-display text-2xl font-semibold leading-tight tracking-[-0.03em]">{project.name}</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-mist">{project.description}</p>
                <p className="mt-4 font-mono text-xs text-mist/80">{project.tools.join(" / ")}</p>
                <a
                  href={project.github_link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group link-underline mt-auto inline-flex min-h-[44px] items-center gap-3 pt-4 text-[15px] font-semibold"
                >
                  View code <span aria-hidden="true" className="nudge">↗</span>
                </a>
              </article>
            ))}
          </div>
        </details>
      </Reveal>
    </div>
  </section>
);

export default ProjectsSection;
