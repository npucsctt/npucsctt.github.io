import {
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  Mail,
  MapPinned,
  Medal,
  Microscope,
  Sparkles,
} from "lucide-react";
import type { ReactNode } from "react";

type Publication = {
  title: string;
  authors: string;
  venue: string;
  status: string;
  meta?: string;
};

type TimelineItem = {
  period: string;
  title: string;
  place: string;
  detail: string;
};

const scholarUrl =
  "https://scholar.google.com/citations?user=mkjAXJgAAAAJ&hl=en";
const githubUrl = "https://github.com/npucsctt";
const email = "ttong_cheng@163.com";

const publications: Publication[] = [
  {
    title: "A Survey on Deep Learning Fundamentals",
    authors:
      "Chunwei Tian, Tongtong Cheng, Zhe Peng, Wangmeng Zuo, Yonglin Tian, Qingfu Zhang, Fei-Yue Wang",
    venue: "Artificial Intelligence Review",
    status: "Published",
    meta: "JCR Q1, CAS Zone 1 Top, IF 13.9",
  },
  {
    title: "A Heterogeneous CNN with Transformers for Image Denoising",
    authors:
      "Chunwei Tian, Tongtong Cheng, Yingpeng Ma, Qi Zhu, Bob Zhang, David Zhang",
    venue: "IEEE Transactions on Consumer Electronics",
    status: "Published",
    meta: "JCR Q1, CAS Zone 2, IF 10.4",
  },
  {
    title: "Graph Convolutional Network for Image Restoration: A Survey",
    authors: "Tongtong Cheng, Tingting Bi, Wen Ji, Chunwei Tian",
    venue: "Mathematics",
    status: "Published",
    meta: "JCR Q1, CAS Zone 3",
  },
  {
    title:
      "Structure-Aware Old-Photo Restoration via Multi-Prior Synergy and Dynamic Scheduling",
    authors: "Tongtong Cheng et al.",
    venue: "IEEE Transactions on Image Processing",
    status: "Under Review",
    meta: "CCF A",
  },
  {
    title:
      "Uncertainty-Guided Histogram Transformer for Lightweight Image Denoising",
    authors: "Tongtong Cheng et al.",
    venue: "IEEE Transactions on Pattern Analysis and Machine Intelligence",
    status: "Under Review",
    meta: "CCF A",
  },
];

const education: TimelineItem[] = [
  {
    period: "Sep 2025 - Jun 2027",
    title: "MPhil in Computer Science",
    place: "School of Data Science, The Chinese University of Hong Kong",
    detail:
      "Advised by Prof. David Zhang and Prof. Chunwei Tian, focusing on computer vision, visual understanding, and multimodal vision.",
  },
  {
    period: "Dec 2024 - May 2025",
    title: "Exchange Student, Aviation",
    place: "Department of Civil Aviation Engineering, The Hong Kong Polytechnic University",
    detail:
      "Worked with Prof. Bing Wang on absolute visual localization for unmanned aerial vehicles.",
  },
  {
    period: "Sep 2021 - Jun 2025",
    title: "BEng in Engineering Thermophysics",
    place: "School of Power and Energy, Northwestern Polytechnical University",
    detail:
      "Selected as a university Leading Action Pioneer, an honor awarded to 10 students across the university.",
  },
];

const projects = [
  {
    title: "Fuzzy-prior Enhanced Image Denoising for Complex Noise",
    period: "Oct 2025 - Present",
    body:
      "Designed a denoising framework that combines fuzzy membership modeling with histogram statistics, local-global feature interaction, and ablation-driven validation for non-stationary noise.",
  },
  {
    title: "Old Photo Restoration and Structural Detail Recovery",
    period: "Aug 2025 - Jan 2026",
    body:
      "Studied generative restoration methods for texture loss, scratches, structural blur, and semantic degradation, with systematic evaluation on public datasets and real samples.",
  },
  {
    title: "Heterogeneous CNN-Transformer Image Denoising",
    period: "Dec 2024 - Nov 2025",
    body:
      "Built a dual-branch image denoising architecture that balances local detail modeling with global context perception; the work was published in IEEE Transactions on Consumer Electronics.",
  },
  {
    title: "Absolute Visual Localization for UAVs",
    period: "Dec 2024 - Jun 2025",
    body:
      "Implemented and validated visual localization methods for cross-scene UAV localization, then organized the engineering codebase as an open-source project.",
  },
];

const awards = [
  "Third Prize, Northwest Division, 18th National College Student Software Innovation Competition, 2025",
  "Second Prize, Seed Group, National AI Application Scenario Innovation Challenge, 2025",
  "Bronze Award, Shaanxi Province, China International College Students' Innovation Competition, 2024",
  "National First Prize, National College Student Aero-engine Concept Design Exchange Competition, 2023",
];

function App() {
  return (
    <main className="site-shell">
      <header className="topbar" aria-label="Primary navigation">
        <a className="mark" href="#top" aria-label="Tongtong Cheng home">
          TC
        </a>
        <nav className="nav-links">
          <a href="#research">Research</a>
          <a href="#publications">Publications</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Computer Vision / Image Restoration / Multimodal Vision</p>
          <h1>Tongtong Cheng</h1>
          <p className="hero-text">
            MPhil student in Computer Science at The Chinese University of Hong
            Kong, working on image restoration, visual understanding, and
            uncertainty-aware learning. Since June 2026, I have also been an
            Algorithm Intern at Alibaba Taotian Group.
          </p>
          <div className="hero-actions" aria-label="Profile links">
            <a className="button primary" href={scholarUrl}>
              Google Scholar <ArrowUpRight size={16} />
            </a>
            <a className="button" href={githubUrl}>
              GitHub <ArrowUpRight size={16} />
            </a>
            <a className="button" href={`mailto:${email}`}>
              Email <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="poster-wrap" aria-label="Minimal research poster">
          <img
            src="/assets/zine-poster.png"
            alt="Minimal zine poster with paper texture, a researcher coding at a computer, and a cobalt image-restoration screen"
          />
        </div>

        <div className="profile-strip" aria-label="Quick profile facts">
          <div>
            <span>Current</span>
            <strong>Algorithm Intern, Alibaba Taotian Group</strong>
          </div>
          <div>
            <span>Education</span>
            <strong>MPhil, CUHK School of Data Science</strong>
          </div>
          <div>
            <span>Tooling</span>
            <strong>Python, PyTorch, model training, ablations</strong>
          </div>
        </div>
      </section>

      <section className="section" id="research">
        <div className="section-heading">
          <p className="eyebrow">Research</p>
          <h2>Restoring visual evidence with models that stay interpretable.</h2>
        </div>
        <div className="research-grid">
          <article>
            <Microscope aria-hidden="true" />
            <h3>Image Restoration</h3>
            <p>
              Denoising, old-photo restoration, local-global feature modeling,
              and structural detail recovery for degraded visual content.
            </p>
          </article>
          <article>
            <Sparkles aria-hidden="true" />
            <h3>Uncertainty-aware Vision</h3>
            <p>
              Fuzzy membership, histogram priors, and lightweight architectures
              for robust representation under non-stationary noise.
            </p>
          </article>
          <article>
            <MapPinned aria-hidden="true" />
            <h3>Visual Localization</h3>
            <p>
              Absolute visual localization for UAVs across changing scenes,
              combining method reproduction, validation, and engineering cleanup.
            </p>
          </article>
        </div>
      </section>

      <section className="section timeline-section" id="experience">
        <div className="section-heading">
          <p className="eyebrow">Experience</p>
          <h2>Education, internship, and research practice.</h2>
        </div>

        <div className="timeline">
          <Timeline
            period="Jun 2026 - Present"
            title="Algorithm Intern"
            place="Alibaba Taotian Group"
            detail="Working on algorithm research and engineering in a production-scale internet environment."
            icon={<BriefcaseBusiness />}
          />
          {education.map((item) => (
            <Timeline key={item.title} {...item} icon={<GraduationCap />} />
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="projects-title">
        <div className="section-heading">
          <p className="eyebrow">Projects</p>
          <h2 id="projects-title">Selected research projects.</h2>
        </div>
        <div className="project-list">
          {projects.map((project, index) => (
            <article className="project-row" key={project.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div>
                <h3>{project.title}</h3>
                <p>{project.body}</p>
              </div>
              <time>{project.period}</time>
            </article>
          ))}
        </div>
      </section>

      <section className="section publications-section" id="publications">
        <div className="section-heading">
          <p className="eyebrow">Publications</p>
          <h2>Papers listed from my CV and Scholar profile.</h2>
        </div>
        <div className="publication-list">
          {publications.map((paper) => (
            <article className="publication" key={paper.title}>
              <div className="pub-status">{paper.status}</div>
              <div>
                <h3>{paper.title}</h3>
                <p className="authors">{paper.authors}</p>
                <p>
                  <em>{paper.venue}</em>
                  {paper.meta ? ` - ${paper.meta}` : ""}
                </p>
              </div>
            </article>
          ))}
        </div>
        <a className="inline-link" href={scholarUrl}>
          Full publication record on Google Scholar <ArrowUpRight size={15} />
        </a>
      </section>

      <section className="section awards-section">
        <div className="section-heading">
          <p className="eyebrow">Recognition</p>
          <h2>Awards and software work.</h2>
        </div>
        <div className="award-grid">
          {awards.map((award) => (
            <article key={award}>
              <Medal aria-hidden="true" />
              <p>{award}</p>
            </article>
          ))}
          <article>
            <BookOpen aria-hidden="true" />
            <p>
              Software copyright: EasyX-based Student Management System, first
              contributor, registration no. 2024SR0444613.
            </p>
          </article>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div>
          <p className="eyebrow">Contact</p>
          <h2>Open to research conversations and thoughtful collaborations.</h2>
        </div>
        <div className="footer-links">
          <a href={`mailto:${email}`}>{email}</a>
          <a href={scholarUrl}>Google Scholar</a>
          <a href={githubUrl}>GitHub</a>
        </div>
      </footer>
    </main>
  );
}

function Timeline({
  period,
  title,
  place,
  detail,
  icon,
}: TimelineItem & { icon: ReactNode; key?: string }) {
  return (
    <article className="timeline-item">
      <div className="timeline-icon">{icon}</div>
      <div>
        <time>{period}</time>
        <h3>{title}</h3>
        <p className="place">{place}</p>
        <p>{detail}</p>
      </div>
    </article>
  );
}

export default App;
