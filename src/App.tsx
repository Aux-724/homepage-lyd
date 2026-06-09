import {
  Award,
  BookOpen,
  Briefcase,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  School,
} from 'lucide-react';

type Publication = {
  title: string;
  authors: string;
  venue: string;
  link: string;
};

type ResearchArea = {
  title: string;
  description: string;
};

const researchAreas: ResearchArea[] = [
  {
    title: 'Combinatorial Optimization',
    description:
      'Learning-based and classical methods for modeling, solving, and evaluating discrete optimization problems.',
  },
  {
    title:
      'Bayesian Optimization and Bandit Methods for Black-box Optimization and Scientific Discovery',
    description:
      'Sample-efficient decision-making methods for expensive black-box systems and scientific workflows.',
  },
  {
    title: 'Optimization for Large-scale Foundation Model Training and Agentic Systems',
    description:
      'Optimization methods that improve scalable model training, inference-time behavior, and agentic systems.',
  },
];

const publications: Publication[] = [
  {
    title: 'EVA-MILP: Towards Standardized Evaluation of MILP Instance Generation',
    authors: 'Yidong Luo, Chenguang Wang, Jiahao Yang, Fanzeng Xia, and Tianshu Yu',
    venue: 'arXiv preprint arXiv:2505.24779, 2025',
    link: 'https://openreview.net/pdf?id=QqlWLkfbq2',
  },
  {
    title: 'Rethinking the Unsolvable: When In-Context Search Meets Test-Time Scaling',
    authors: 'Fanzeng Xia*, Yidong Luo*, Tinko Sebastian Bartels, Yaqi Xu, and Tongxin Li',
    venue: 'arXiv preprint arXiv:2505.22290, 2025',
    link: 'https://arxiv.org/pdf/2505.22290',
  },
];

const teaching = [
  {
    course: 'MAT3007: Optimization',
    term: 'Spring 2026',
    role: 'Undergraduate Course',
    place: 'The Chinese University of Hong Kong, Shenzhen',
  },
  {
    course: 'MAT3007: Optimization',
    term: 'Fall 2025',
    role: 'Undergraduate Course',
    place: 'The Chinese University of Hong Kong, Shenzhen',
  },
];

const services = [
  {
    role: 'Gold Reviewer',
    venue: 'ICML 2026',
  },
  {
    role: 'Reviewer',
    venue: 'NeurIPS 2026',
  },
];

const experiences = [
  {
    role: 'Research Intern',
    organization: 'Shanghai AI Laboratory',
    period: 'June 2026 - Present',
  },
];

const skillGroups = [
  {
    label: 'Programming',
    items: ['Python', 'R', 'MATLAB'],
  },
  {
    label: 'Optimization',
    items: ['CVXPY', 'Gurobi'],
  },
  {
    label: 'Machine Learning',
    items: ['PyTorch', 'TensorFlow'],
  },
];

const navItems = [
  { label: 'Research', href: '#research' },
  { label: 'Publications', href: '#publications' },
  { label: 'Experience', href: '#experience' },
  { label: 'CV', href: '#cv' },
  { label: 'Notes', href: '#notes' },
  { label: 'Teaching', href: '#teaching' },
  { label: 'Service', href: '#service' },
  { label: 'Contact', href: '#contact' },
];

function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Yidong Luo home">
          <span className="brand-mark">YL</span>
          <span>Yidong Luo</span>
        </a>
        <nav aria-label="Primary navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero section-band">
          <div className="container hero-grid" data-window-title="About Yidong Luo">
            <div className="hero-copy">
              <p className="eyebrow">Data Science Ph.D. Student</p>
              <h1>Yidong Luo</h1>
              <p className="lead">
                I work on learning-based optimization methods at the School of Data Science,
                The Chinese University of Hong Kong, Shenzhen, advised by{' '}
                <a href="https://mypage.cuhk.edu.cn/academics/yutianshu/">Prof. Tianshu Yu</a>.
              </p>
              <div className="hero-actions" aria-label="Primary contact links">
                <a className="button button-primary" href="mailto:yidongluo@link.cuhk.edu.cn">
                  <Mail size={18} aria-hidden="true" />
                  Email
                </a>
                <a className="button" href="./cv.pdf" target="_blank" rel="noreferrer">
                  <FileText size={18} aria-hidden="true" />
                  CV
                </a>
                <a className="button" href="https://github.com/Aux-724" target="_blank" rel="noreferrer">
                  <Github size={18} aria-hidden="true" />
                  GitHub
                </a>
                <a className="button" href="https://www.zhihu.com/people/lyd-92-81" target="_blank" rel="noreferrer">
                  <MessageCircle size={18} aria-hidden="true" />
                  Zhihu
                </a>
              </div>
            </div>

            <aside className="profile-panel" aria-label="Profile summary">
              <img src="./yidong-luo.jpg" alt="Portrait of Yidong Luo" />
              <div className="profile-facts">
                <p>
                  <MapPin size={16} aria-hidden="true" />
                  Shenzhen, China
                </p>
                <p>
                  <School size={16} aria-hidden="true" />
                  CUHK-Shenzhen
                </p>
                <p>
                  <GraduationCap size={16} aria-hidden="true" />
                  Ph.D. expected 2029
                </p>
              </div>
            </aside>
          </div>
        </section>

        <section className="section-band light" id="research">
          <div className="container two-column" data-window-title="Research Interests">
            <div>
              <p className="section-kicker">Research</p>
              <h2>Optimization for discovery and intelligent systems</h2>
              <p className="section-intro">
                My research interests include combinatorial optimization, Bayesian optimization
                and bandit methods for black-box optimization and scientific discovery, and
                optimization for large-scale foundation model training and agentic systems.
              </p>
            </div>
            <div className="research-grid">
              {researchAreas.map((area) => (
                <article className="research-card" key={area.title}>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-band" id="publications">
          <div className="container" data-window-title="Publications">
            <div className="section-heading-row">
              <div>
                <p className="section-kicker">Publications</p>
                <h2>Selected papers</h2>
              </div>
            </div>
            <div className="publication-list">
              {publications.map((publication) => (
                <article className="publication-card" key={publication.title}>
                  <div>
                    <h3>{publication.title}</h3>
                    <p className="authors">{publication.authors}</p>
                    <p className="venue">{publication.venue}</p>
                  </div>
                  <a
                    className="icon-link"
                    href={publication.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open PDF for ${publication.title}`}
                  >
                    <FileText size={18} aria-hidden="true" />
                    PDF
                    <ExternalLink size={15} aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-band light" id="experience">
          <div className="container two-column compact" data-window-title="Experience">
            <div>
              <p className="section-kicker">Experience</p>
              <h2>Research experience</h2>
            </div>
            <div className="timeline">
              {experiences.map((item) => (
                <article className="timeline-item" key={`${item.role}-${item.organization}`}>
                  <div>
                    <span>{item.period}</span>
                    <h3>{item.role}</h3>
                    <p>{item.organization}</p>
                  </div>
                  <p>
                    <Briefcase size={17} aria-hidden="true" />
                    Research Intern
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-band light" id="cv">
          <div className="container note-layout" data-window-title="Curriculum Vitae">
            <div>
              <p className="section-kicker">CV</p>
              <h2>Curriculum Vitae</h2>
              <p className="section-intro">
                A current PDF version of my curriculum vitae is available for academic and
                research-related reference.
              </p>
            </div>
            <a className="note-download" href="./cv.pdf" target="_blank" rel="noreferrer">
              <FileText size={26} aria-hidden="true" />
              <span>
                <strong>Open CV</strong>
                <small>Curriculum Vitae PDF</small>
              </span>
              <Download size={20} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="section-band" id="notes">
          <div className="container note-layout" data-window-title="Notes">
            <div>
              <p className="section-kicker">Notes</p>
              <h2>Convex Optimization Notes</h2>
              <p className="section-intro">
                A set of notes covering convex sets and functions, duality, algorithms, and
                applications in machine learning and data science.
              </p>
            </div>
            <a className="note-download" href="./convex-optimization-notes.pdf">
              <BookOpen size={26} aria-hidden="true" />
              <span>
                <strong>Download PDF</strong>
                <small>Convex Optimization Notes</small>
              </span>
              <Download size={20} aria-hidden="true" />
            </a>
          </div>
        </section>

        <section className="section-band light" id="teaching">
          <div className="container two-column compact" data-window-title="Teaching">
            <div>
              <p className="section-kicker">Teaching</p>
              <h2>Course activity</h2>
            </div>
            <div className="timeline">
              {teaching.map((item) => (
                <article className="timeline-item" key={`${item.course}-${item.term}`}>
                  <div>
                    <span>{item.term}</span>
                    <h3>{item.course}</h3>
                    <p>{item.role}</p>
                  </div>
                  <p>{item.place}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-band" id="service">
          <div className="container two-column compact" data-window-title="Academic Service">
            <div>
              <p className="section-kicker">Service</p>
              <h2>Academic service</h2>
            </div>
            <div className="timeline">
              {services.map((item) => (
                <article className="timeline-item" key={`${item.role}-${item.venue}`}>
                  <div>
                    <span>{item.venue}</span>
                    <h3>{item.role}</h3>
                  </div>
                  <p>
                    <Award size={17} aria-hidden="true" />
                    Conference Review
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section-band light">
          <div className="container two-column compact" data-window-title="Background">
            <div>
              <p className="section-kicker">Background</p>
              <h2>Education and tools</h2>
            </div>
            <div className="background-grid">
              <article className="background-block">
                <h3>Education</h3>
                <ul>
                  <li>
                    <strong>Ph.D. in Data Science</strong>
                    <span>The Chinese University of Hong Kong, Shenzhen, expected 2029</span>
                  </li>
                  <li>
                    <strong>B.Sc. in Psychology</strong>
                    <span>The Chinese University of Hong Kong, Shenzhen, 2024</span>
                  </li>
                </ul>
              </article>
              <article className="background-block">
                <h3>Skills</h3>
                <div className="skill-groups">
                  {skillGroups.map((group) => (
                    <div key={group.label}>
                      <span>{group.label}</span>
                      <p>{group.items.join(' / ')}</p>
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="contact">
        <div className="container footer-grid" data-window-title="Contact">
          <div>
            <h2>Yidong Luo</h2>
            <p>Ph.D. student in Data Science at CUHK-Shenzhen.</p>
          </div>
          <div className="footer-links">
            <a href="mailto:yidongluo@link.cuhk.edu.cn">
              <Mail size={17} aria-hidden="true" />
              yidongluo@link.cuhk.edu.cn
            </a>
            <a href="https://github.com/Aux-724" target="_blank" rel="noreferrer">
              <Github size={17} aria-hidden="true" />
              github.com/Aux-724
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
