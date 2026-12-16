import React from "react";
import portrait from "./assets/andres-portrait.jpg";

const projects = [
  {
    number: "01",
    name: "Intramural Sports Web App",
    context: "CEN3031 Course Project",
    dates: "August – December 2025",
    link: "https://github.com/kasrakarkheiran/SWEProject",
    linkLabel: "View project on GitHub",
    stack: ["MongoDB", "Express", "React", "Node.js"],
    details: [
      "Developed a responsive MERN-stack app where users can create and join casual sports meetups.",
      "Built RESTful APIs with controllers and routes, and handled authentication with JWT and React Context.",
      "Collaborated in a four-person Scrum team, coordinating sprint planning, reviews, and retrospectives.",
    ],
  },
  {
    number: "02",
    name: "TPC-DS Storefront",
    context: "CIS4301 Course Project",
    dates: "January – May 2026",
    link: "https://github.com/vidovichandres/databases_project",
    linkLabel: "View project on GitHub",
    stack: ["MariaDB", "Python", "SQL"],
    details: [
      "Built a Python and MariaDB backend to manage customer, item, and order data for a retail storefront.",
      "Wrote SQL queries for CRUD workflows, including inventory management and customer verification.",
      "Organized data models with object-oriented programming and implemented filtering through classes.",
    ],
  },
];

const skillGroups = [
  {
    title: "Languages",
    items: ["Python", "JavaScript", "C++", "SQL", "HTML", "CSS"],
  },
  {
    title: "Frameworks & libraries",
    items: ["MongoDB", "Express", "React", "Node.js", "NumPy", "Pandas"],
  },
  {
    title: "Tools",
    items: [
      "PyCharm",
      "VS Code",
      "GitHub",
      "MATLAB",
      "MariaDB",
      "Jira",
      "Claude Code",
      "MS Office",
    ],
  },
  {
    title: "Other",
    items: ["Technical writing", "Agile & Scrum", "Marketing", "Management"],
  },
];

const coursework = [
  "Calculus 3 · MAC2313",
  "Programming Fundamentals · COP3504C",
  "Discrete Structures · COT3100",
  "Computer Organization · CDA3101",
  "Data Structures & Algorithms · COP3530",
  "Linear Algebra · MAS3114",
  "Software Engineering · CEN3031",
  "Databases · CIS4301",
];

function ArrowIcon() {
  return <span aria-hidden="true" className="arrow">↗</span>;
}

function LinkedInIcon() {
  return (
    <svg
      aria-hidden="true"
      className="social-icon"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28h.01ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14Zm1.78 13.02H3.56V9h3.56v11.45Z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      aria-hidden="true"
      className="social-icon"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M12 .7a11.3 11.3 0 0 0-3.57 22c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.34-3.8-1.34-.52-1.31-1.26-1.66-1.26-1.66-1.03-.71.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.02 1.74 2.66 1.24 3.31.95.1-.74.4-1.24.72-1.52-2.5-.28-5.14-1.25-5.14-5.59 0-1.24.44-2.25 1.16-3.04-.12-.29-.5-1.44.11-3 0 0 .95-.3 3.1 1.16a10.75 10.75 0 0 1 5.64 0c2.15-1.46 3.1-1.16 3.1-1.16.61 1.56.23 2.71.11 3a4.38 4.38 0 0 1 1.16 3.04c0 4.35-2.64 5.3-5.15 5.58.4.35.76 1.04.76 2.1v3.1c0 .3.21.65.78.54A11.3 11.3 0 0 0 12 .7Z" />
    </svg>
  );
}

function ReactIcon() {
  return (
    <svg
      aria-hidden="true"
      className="react-icon"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="12" cy="12" r="1.8" />
      <g fill="none" stroke="currentColor" strokeWidth="1">
        <ellipse cx="12" cy="12" rx="10" ry="3.8" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}

function SectionHeading({ index, title, note }) {
  return (
    <div className="section-heading">
      <span className="section-index">{index}</span>
      <h2>{title}</h2>
      {note && <span className="section-note">{note}</span>}
    </div>
  );
}

function App() {
  return (
    <main>
      <header className="topbar">
        <nav aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#experience">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <h1>Andres Vidovich<span className="period">.</span></h1>
          <p className="hero-summary">
            Computer Science student at the University of Florida
            seeking to translate classroom concepts into real-world projects.
          </p>
          <div className="hero-links">
            <a
              className="text-link text-link-light"
              href="https://linkedin.com/in/andres-vidovich/"
              target="_blank"
              rel="noreferrer"
            >
              <LinkedInIcon />
              LinkedIn <ArrowIcon />
            </a>
            <a
              className="text-link text-link-light"
              href="https://github.com/vidovichandres"
              target="_blank"
              rel="noreferrer"
            >
              <GitHubIcon />
              GitHub <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      <section className="intro section-wrap" id="about">
        <SectionHeading index="01" title="About me"/>
        <div className="intro-content">
          <img
            className="intro-portrait"
            src={portrait}
            alt="Portrait of Andres Vidovich"
          />
          <div className="intro-copy">
            <p>
              Hello, my name is Andres Vidovich!
              I am currently a third-year Computer Science major at the University of Florida and
              a hard-working, motivated student who is always looking to learn new things.
              Right now, my interests include topics such as artificial intelligence and networking.
              I am currently seeking to employ my skills at an internship so that I collaborate with
              others to create something with a lasting impact.
            </p>
          </div>
        </div>
      </section>

      <section className="education section-wrap">
        <SectionHeading index="02" title="Education"/>
        <div className="education-card">
          <div className="education-main">
            <div>
              <h2>University of Florida <span>·</span> Gainesville, FL</h2>
              <p className="education-minor">B.S. in Computer Science</p>
              <p className="education-minor">Minor in Business Administration</p>
            </div>
            <span className="education-date">Expected May 2028</span>
          </div>
          <div className="education-meta">
            <span><strong>3.5 / 4.0</strong> Cumulative GPA, Dean's List</span>
          </div>
          <div className="coursework">
            <span className="coursework-label">Selected coursework</span>
            <div className="coursework-list">
              {coursework.map((course) => <span key={course}>{course}</span>)}
            </div>
          </div>
        </div>
      </section>  

      <section className="projects section-wrap" id="experience">
        <SectionHeading index="03" title="Selected projects"/>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-heading">
                <div>
                  <p className="card-kicker">{project.context}<span>  ·  </span>{project.dates}</p>
                  <h3>{project.name}</h3>
                </div>
                <a
                  className="project-link"
                  href={project.link} 
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`${project.linkLabel}: ${project.name}`}
                >
                  <GitHubIcon />
                </a>
              </div>
              <div className="project-bottom">
                <ul>
                  {project.details.map((detail) => <li key={detail}>{detail}</li>)}
                </ul>
                <div className="stack-list" aria-label="Technologies used">
                  {project.stack.map((item) => <span key={item}>{item}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="skills section-wrap">
        <SectionHeading index="04" title="Skills & tools"/>
        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <div className="skill-group" key={group.title}>
              <span className="skill-group-index">0{index + 1}</span>
              <h3>{group.title}</h3>
              <div className="skill-tags">
                {group.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="extras section-wrap">
        <SectionHeading index="05" title="Beyond the classroom"/>
        <div className="extras-grid">
          <article className="extra-card">
            <span className="extra-label">01</span>
            <h3>Awards</h3>
            <p>National Merit Scholar <span>— National Merit Corporation</span></p>
            <p>Florida Academic Scholar <span>— Bright Futures</span></p>
          </article>
          <article className="extra-card">
            <span className="extra-label">02</span>
            <h3>Volunteer work</h3>
            <p>Media Assistant <span>— First Baptist Tampa</span></p>
            <ul className="extra-list">
              <li>
                100 hours
              </li>
              <li className="extra-description">
                Designed graphics and print materials, supported production
              workflows, and photographed social media campaigns.
              </li>
            </ul>
          
          </article>
          <article className="extra-card">
            <span className="extra-label">03</span>
            <h3>Certifications</h3>
            <p>Microsoft Office Specialist<span>— Certiport</span></p>
          </article>
        </div>
      </section>

      <footer className="footer" id="contact">
        <div className="footer-main">
          <p className="eyebrow">Questions?</p>
          <a className="button button-light footer-button" href="mailto:vidovichandres@gmail.com">
            Email me<ArrowIcon />
          </a>
        </div>
        <div className="footer-bottom">

          <a href="mailto:vidovichandres@gmail.com">vidovichandres@gmail.com</a>
          <a href="https://linkedin.com/in/andres-vidovich/" target="_blank" rel="noreferrer">
            <LinkedInIcon /> LinkedIn <ArrowIcon />
          </a>
          <a href="https://github.com/vidovichandres" target="_blank" rel="noreferrer">
            <GitHubIcon /> GitHub <ArrowIcon />
          </a>
          <span className="footer-badge">
            <ReactIcon />
            Built with React
          </span>
          <span>© {new Date().getFullYear()} Andres Vidovich</span>
          
        </div>
      </footer>
    </main>
  );
}

export default App;
