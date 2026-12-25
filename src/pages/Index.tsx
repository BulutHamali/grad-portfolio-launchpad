import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { ArrowUpRight, ArrowRight, Menu, X } from "lucide-react";
import { SEO } from "@/components/SEO";
import "@/styles/portfolio.css";

const projects = [
  [
    "BioSignal Radar",
    "AI applications",
    "Research trends, surfaced from biomedical literature.",
    "https://biosignal-radar.vercel.app",
  ],
  [
    "ClinPilot",
    "AI applications",
    "Multi-agent analysis for clinical trial research.",
    "https://clinpilot.buluthamali.com",
  ],
  [
    "UsePhrased",
    "AI applications",
    "A writing product with paid tools and free translators.",
    "https://usephrased.com",
  ],
  [
    "MLAnalyzer",
    "Scientific computing",
    "A drug-classification workflow using synthetic patient data.",
    "/projects/protein-prediction",
  ],
  [
    "SDTM & ADaM",
    "Scientific computing",
    "Clinical data preparation and reporting using CDISC standards.",
    "https://github.com/BulutHamali/sdtm-adam-pipeline",
  ],
  [
    "BioFlow MLOps",
    "In development",
    "Connecting Kubernetes, HPC, and reproducible scientific inference.",
    "https://bioflow-mlops.vercel.app/",
  ],
];
const genomicsProjects = [
  ["Single-cell workflow", "https://scrna-reproducell.buluthamali.com/"],
  ["Variant-calling pilot", "https://genomics-reproducell.vercel.app"],
];
const credentials = [
  [
    "Machine Learning Engineer – Associate",
    "aws-machine-learning-engineer-associate.png",
    "4020afdf-074c-4a5e-9b14-815744123b66",
    "December 2026",
    "December 2029",
  ],
  [
    "Data Engineer – Associate",
    "aws-data-engineer-associate.png",
    "6688ffec-b8a3-4595-9309-7e7ef7eca933",
    "November 2026",
    "November 2029",
  ],
  [
    "Solutions Architect – Associate",
    "aws-solutions-architect-associate.png",
    "39436f04-6e17-4ae4-a5ab-1d3857e395bc",
    "October 2026",
    "October 2029",
  ],
  [
    "Cloud Practitioner",
    "aws-cloud-practitioner.png",
    "abb08c99-5fb7-4239-85d6-f8f9519c801a",
    "May 2026",
    "November 2029",
  ],
];
const External = ({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) => (
  <a
    className="text-link"
    href={href}
    target="_blank"
    rel="noopener noreferrer"
  >
    {children}
    <ArrowUpRight size={16} />
  </a>
);

export default function Index() {
  const { hash } = useLocation();
  useEffect(() => {
    if (hash === "#contact") {
      document.getElementById("contact")?.scrollIntoView();
    }
  }, [hash]);
  const [menu, setMenu] = useState(false);
  const [filter, setFilter] = useState("All");
  return (
    <div className="portfolio">
      <SEO />
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header">
        <nav className="shell nav-inner" aria-label="Main navigation">
          <a className="wordmark" href="#top">
            Bulut Hamali<span>, PhD</span>
          </a>
          <button
            className="menu-toggle"
            aria-label={menu ? "Close navigation" : "Open navigation"}
            aria-expanded={menu}
            aria-controls="navigation"
            onClick={() => setMenu(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
          <div id="navigation" className={`nav-links ${menu ? "is-open" : ""}`}>
            {[
              ["Work", "projects"],
              ["Expertise", "skills"],
              ["About", "about"],
              ["Contact", "contact"],
            ].map(([title, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
                {title}
                {id === "contact" && <ArrowUpRight size={14} />}
              </a>
            ))}
          </div>
        </nav>
      </header>
      <main id="main">
        <section id="top" className="hero shell">
          <p className="eyebrow">
            Bioinformatics Scientist · Computational Biologist
          </p>
          <h1>
            Bioinformatics.
            <br />
            <span>Reproducible by design.</span>
          </h1>
          <p className="hero-description">
            I’m Bulut, a computational biologist with a PhD in Biochemistry and 14+ years of wet lab experience. I analyze single-cell and genomic data and build reproducible Nextflow pipelines on AWS.
          </p>
          <div className="hero-actions">
            <a className="primary-link" href="#projects">
              View projects <ArrowRight size={17} />
            </a>
            <a className="text-link" href="#contact">
              Get in touch <ArrowUpRight size={17} />
            </a>
          </div>
          <div className="hero-signature">
            <span className="profile-frame">
              <img
                src="/bulut-hamali-profile.jpeg"
                alt="Bulut Hamali"
                width="44"
                height="44"
              />
            </span>
            <div>
              <strong>Bulut Hamali, PhD</strong>
              <span>Based in Cincinnati, Ohio.</span>
            </div>
            <a href="#certifications">
              4× AWS Certified <ArrowUpRight size={14} />
            </a>
          </div>
        </section>
        <section id="projects" className="work-section section-pad">
          <div className="shell">
            <div className="section-heading">
              <div>
                <p className="eyebrow">Portfolio / 01—03</p>
                <h2>Selected projects</h2>
              </div>
              <p>
                Scientific analysis platforms, machine learning workflows, and
                AI applications.
              </p>
            </div>
            <article className="feature feature-main">
              <div className="feature-copy">
                <p className="eyebrow">01 / Cancer genomics</p>
                <h3>OncoAtlas</h3>
                <p className="feature-lead">
                  Public breast cancer data,
                  <br />
                  <span>from cohort to cell.</span>
                </p>
                <p className="feature-detail">
                  I analyzed 45 bulk RNA-seq samples, 10,000 single cells, one
                  spatial tissue section, and DNA methylation data. The datasets
                  come from different patients, and the site lists what the
                  results cannot show.
                </p>
                <External href="https://oncology-multiomics-atlas.vercel.app">
                  Explore OncoAtlas
                </External>
              </div>
              <div className="feature-visual">
                <div className="browser-bar">
                  <i />
                  <i />
                  <i />
                  <small>OncoAtlas / single-cell map, labels from the source study</small>
                </div>
                <img
                  src="/project-screenshots/oncology-multiomics-atlas.jpg"
                  alt="OncoAtlas map of 10,000 breast cancer single cells, colored by cell type"
                  width="1440"
                  height="900"
                  loading="lazy"
                />
              </div>
              <div className="platform-links">
                <span>More genomics projects</span>
                {genomicsProjects.map(([name, url]) => (
                  <External key={name} href={url}>
                    {name}
                  </External>
                ))}
              </div>
            </article>
            <div className="feature-pair">
              <article className="feature">
                <div className="feature-copy">
                  <p className="eyebrow">02 / Machine learning + genomics</p>
                  <h3>
                    Drug discovery
                    <br />
                    target prioritization
                  </h3>
                  <p className="feature-detail">
                    A model trained on 2021 data and tested on 338 genes that
                    gained a clinical-phase drug by 2026. It beat chance, but
                    ranking by gene essentiality alone did better (14.71×).
                  </p>
                  <div className="result">
                    <strong>5.59×</strong>
                    <span>
                      the rate expected by chance
                      <br />
                      in the top 1% of genes
                    </span>
                  </div>
                  <External href="https://drugtargets.buluthamali.com/">
                    View project
                  </External>
                </div>
                <div className="project-note">
                  Python · AWS Batch · Nextflow · Terraform
                </div>
              </article>
              <article className="feature research-feature">
                <div className="feature-copy">
                  <p className="eyebrow">03 / Applied AI</p>
                  <h3>ResearchGapFinder</h3>
                  <p className="feature-detail">
                    An AI pipeline that analyzes biomedical literature to
                    identify potential research gaps, with interchangeable LLM
                    backends.
                  </p>
                  <External href="https://researchgapfinder.buluthamali.com">
                    View ResearchGapFinder
                  </External>
                </div>
                <img
                  src="/project-screenshots/research-gap-finder.jpg"
                  alt="ResearchGapFinder application interface"
                  width="1200"
                  height="750"
                  loading="lazy"
                />
              </article>
            </div>
          </div>
        </section>
        <section id="skills" className="shell section-pad">
          <p className="eyebrow">Technical background</p>
          <h2>Areas of work</h2>
          <div className="expertise-grid">
            {[
              [
                "Scientific computing",
                "Analyzing biological data and developing workflows that record parameters, software versions, and results.",
                "Scanpy · Seurat · R · Nextflow · nf-core",
                "OncoAtlas & the single-cell workflow",
              ],
              [
                "Cloud infrastructure",
                "Configuring cloud resources and infrastructure as code for applications and scientific workflows.",
                "AWS · Terraform · Docker · Nextflow",
                "Drug Discovery Target Prioritization",
              ],
              [
                "AI applications",
                "Building applications that connect language models, APIs, and web interfaces, including multi-agent workflows.",
                "Python · React · Next.js · LLM APIs",
                "ResearchGapFinder & ClinPilot",
              ],
            ].map(([title, description, tools, evidence], i) => (
              <article key={title}>
                <span className="discipline-number">0{i + 1}</span>
                <h3>{title}</h3>
                <p>{description}</p>
                <small>{tools}</small>
                <span className="evidence">In practice: {evidence}</span>
              </article>
            ))}
          </div>
        </section>
        <section id="about" className="about-section section-pad">
          <div className="shell">
            <div className="about-grid">
              <div>
                <p className="eyebrow">About</p>
                <h2>
                  From the lab bench
                  <br />
                  to the cloud.
                </h2>
                <span className="profile-frame portrait">
                  <img
                    src="/bulut-hamali-profile.jpeg"
                    alt="Portrait of Bulut Hamali"
                    width="230"
                    height="230"
                    loading="lazy"
                  />
                </span>
              </div>
              <div className="about-copy">
                <p>
                  I earned my PhD in Biochemistry at the Medical University of Vienna, then did postdoctoral research at Oregon State University, UCSF, The Ohio State University and the University of Cincinnati. Sequencing data led me from the bench into computational biology.
                </p>
                <p>
                  At the University of Cincinnati, I used single-cell RNA-seq and spatial transcriptomics to study the Mediator complex. I now build reproducible analysis workflows with Nextflow, nf-core pipelines and AWS.
                </p>
                <p>
                  I share research and technical work through publications and a
                  community of 6,000+ followers on LinkedIn.
                </p>
                <div
                  className="community-credentials"
                  aria-label="Professional community"
                >
                  <div>
                    <strong>Former Nextflow Ambassador</strong>
                    <span>Scientific workflow community</span>
                  </div>
                  <a
                    href="https://www.linkedin.com/in/bulut-hamali/"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <strong>
                      6,000+ LinkedIn followers <ArrowUpRight size={14} />
                    </strong>
                    <span>Connect and follow my work</span>
                  </a>
                </div>
                <div className="about-links">
                  <External href="https://scholar.google.com.sg/citations?user=aQ0Ml_wAAAAJ&hl=en">
                    Publications
                  </External>
                </div>
                <div className="education">
                  <span>Postdoc</span>
                  <small>University of Cincinnati · 2026 to present</small>
                  <span>Postdoc</span>
                  <small>University of Cincinnati · 2024 to 2025</small>
                  <span>Postdoc</span>
                  <small>The Ohio State University · 2022 to 2023</small>
                  <span>Postdoc</span>
                  <small>UCSF · 2021 to 2022</small>
                  <span>Postdoc</span>
                  <small>Oregon State University · 2019 to 2021</small>
                  <span>PhD · Biochemistry</span>
                  <small>Medical University of Vienna</small>
                  <span>MS · Genetics & Developmental Biology</span>
                  <small>University of Vienna</small>
                  <span>BS · Molecular Biology & Genetics</span>
                  <small>Halic University</small>
                </div>
              </div>
            </div>
            <div id="certifications" className="credentials">
              <div>
                <p className="eyebrow">Credentials</p>
                <h3>AWS certifications</h3>
              </div>
              {credentials.map(([name, image, id, issued, validThrough]) => (
                <a
                  className="credential"
                  key={id}
                  href={`https://www.credly.com/badges/${id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img
                    src={`/certifications/${image}`}
                    alt={`AWS Certified ${name} badge`}
                    width="90"
                    height="90"
                    loading="lazy"
                  />
                  <div>
                    <small>AWS Certified</small>
                    <h4>{name}</h4>
                    <span>
                      Issued {issued}
                      <br />
                      Valid through {validThrough}
                    </span>
                    <strong>
                      Verify credential <ArrowUpRight size={13} />
                    </strong>
                  </div>
                </a>
              ))}
            </div>
            <section
              className="additional-training"
              aria-labelledby="training-title"
            >
              <div>
                <p className="eyebrow">Additional training</p>
                <h3 id="training-title">Software & applied AI</h3>
              </div>
              <div className="training-item">
                <h4>AI Solutions Developer</h4>
                <p>Per Scholas · Career Accelerator</p>
                <p>Valedictorian · May 20, 2026</p>
                <a
                  className="training-distinction"
                  href="/certifications/per-scholas-ai-valedictorian.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View AI Solutions Developer Valedictorian Award (opens in a new tab)"
                >
                  View award <ArrowUpRight size={13} />
                </a>
              </div>
              <div className="training-item">
                <h4>Software Engineering Training Course</h4>
                <p>Per Scholas</p>
                <p>Completed August 5, 2025</p>
                <a
                  className="training-distinction"
                  href="/certifications/per-scholas-software-engineering.png"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Software Engineering certificate of completion (opens in a new tab)"
                >
                  View certificate <ArrowUpRight size={13} />
                </a>
              </div>
            </section>
          </div>
        </section>
        <section className="shell section-pad" aria-labelledby="more-work">
          <p className="eyebrow">Additional work</p>
          <h2 id="more-work">More projects</h2>
          <div
            className="work-filters"
            role="group"
            aria-label="Filter projects"
          >
            {[
              "All",
              "AI applications",
              "Scientific computing",
              "In development",
            ].map((item) => (
              <button
                key={item}
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>
          <div className="project-list" aria-live="polite">
            {projects
              .filter((item) => filter === "All" || item[1] === filter)
              .map(([name, category, description, url]) => (
                <a
                  className="project-row"
                  key={name}
                  href={url}
                  {...(url.startsWith("https")
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                >
                  <div>
                    <h3>{name}</h3>
                    <span
                      className={
                        category === "In development" ? "development-label" : ""
                      }
                    >
                      {category}
                    </span>
                  </div>
                  <p>{description}</p>
                  <ArrowUpRight size={20} />
                </a>
              ))}
          </div>
          <p className="development-caption">
            Projects marked “In development” have public previews; features and
            scientific validation are still progressing.
          </p>
        </section>
        <section id="contact" className="contact-section section-pad">
          <div className="shell contact-grid">
            <div>
              <p className="eyebrow">Contact</p>
              <h2>Get in touch</h2>
              <p>
                I’m open to bioinformatics scientist, staff scientist and bioinformatics engineer roles, research collaborations, and projects involving genomic data and cloud-based scientific workflows.
              </p>
              <div className="about-links">
                <External href="https://github.com/BulutHamali">
                  GitHub
                </External>
                <External href="https://www.linkedin.com/in/bulut-hamali/">
                  LinkedIn
                </External>
                <External href="https://www.youtube.com/@BulutHamali">
                  YouTube
                </External>
              </div>
            </div>
            <form action="https://formspree.io/f/xeokdkaq" method="POST">
              <div className="form-pair">
                <label htmlFor="contact-name">
                  Name
                  <input
                    id="contact-name"
                    name="name"
                    autoComplete="name"
                    required
                  />
                </label>
                <label htmlFor="contact-email">
                  Email
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                  />
                </label>
              </div>
              <label htmlFor="contact-subject">
                Subject
                <input id="contact-subject" name="subject" required />
              </label>
              <label htmlFor="contact-message">
                Message
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                />
              </label>
              <button className="primary-link" type="submit">
                Send message <ArrowUpRight size={17} />
              </button>
            </form>
          </div>
        </section>
      </main>
      <footer className="shell site-footer">
        <span>© {new Date().getFullYear()} Bulut Hamali</span>
        <span>Bioinformatics · Cloud computing</span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
