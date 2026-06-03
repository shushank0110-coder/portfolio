const { useEffect, useMemo, useRef, useState } = React;
const { motion } = window.Motion || {};

const skills = [
  ["C++", "C++", 92],
  ["OOP", "Object-Oriented Programming", 86],
  ["PS", "Problem Solving", 82],
  ["DS", "Data Structures", 74],
  ["OS", "Operating Systems", 68],
  ["WEB", "Web Development (Learning)", 58]
];

const projects = [
  {
    title: "Student Management System",
    copy: "A C++ console project focused on records, menus, validation, and clean data handling.",
    tags: ["C++", "OOP", "File Handling"],
    github: "https://github.com/shushank0110-coder/portfolio"
  },
  {
    title: "Library Management System",
    copy: "Book issue, return, search, and member workflows built around practical programming logic.",
    tags: ["C++", "Data", "Logic"],
    github: "https://github.com/shushank0110-coder/portfolio"
  },
  {
    title: "Bank Management System",
    copy: "Account creation, deposits, withdrawals, and balance checks with a structured flow.",
    tags: ["C++", "Systems", "CLI"],
    github: "https://github.com/shushank0110-coder/portfolio"
  },
  {
    title: "Calculator Application",
    copy: "Fast arithmetic utility designed to strengthen core syntax, functions, and user input.",
    tags: ["C++", "Math", "Practice"],
    github: "https://github.com/shushank0110-coder/portfolio"
  },
  {
    title: "Portfolio Website",
    copy: "A futuristic personal website built to present learning, projects, and ambition.",
    tags: ["React", "Three.js", "GSAP"],
    github: "https://github.com/shushank0110-coder/portfolio"
  }
];

const milestones = [
  ["2024", "Started Programming", "Built a foundation in C++ syntax, logic, loops, functions, and problem solving."],
  ["2025", "C++ Programming Completed", "Moved into object-oriented programming, data structures, and practical console projects."],
  ["Now", "Bahra University", "Studying bachelor degree coursework with computer science related learning."],
  ["Next", "Software Development", "Learning modern web development, systems thinking, and production-quality engineering."]
];

const achievements = [
  ["01", "Completed C++ Programming", "Strong command of fundamentals, OOP concepts, and project-oriented practice."],
  ["02", "Academic Learning Journey", "Building a computer science base through university study and self-learning."],
  ["03", "Problem Solving Practice", "Developing the habit of breaking hard ideas into clear, testable logic."]
];

function App() {
  const [loaded, setLoaded] = useState(false);
  const [light, setLight] = useState(false);
  const [typed, setTyped] = useState("");
  const [sent, setSent] = useState(false);
  const fullSubtitle = "Student Developer | C++ Programmer | Future Software Engineer";

  useEffect(() => {
    document.body.classList.toggle("light", light);
  }, [light]);

  useEffect(() => {
    const timer = setTimeout(() => setLoaded(true), 1150);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    let index = 0;
    const type = setInterval(() => {
      setTyped(fullSubtitle.slice(0, index));
      index += 1;
      if (index > fullSubtitle.length) clearInterval(type);
    }, 42);
    return () => clearInterval(type);
  }, []);

  useEffectsAndAnimation();

  const counters = useMemo(
    () => [
      ["17", "Years Old"],
      ["6+", "Core Skills"],
      ["5", "Projects"]
    ],
    []
  );

  function submitForm(event) {
    event.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3200);
  }

  return (
    <>
      <div className={`loader ${loaded ? "done" : ""}`} aria-hidden="true">
        <div className="loader-mark"><span>SP</span></div>
      </div>

      <div className="progress" />
      <div className="cursor" />
      <div className="cursor-dot" />
      <div className="noise" />
      <div className="orb-field" aria-hidden="true">
        <span className="energy-orb" />
        <span className="energy-orb" />
        <span className="energy-orb" />
      </div>

      <nav className="nav">
        <div className="nav-inner">
          <a className="brand magnetic" href="#home" aria-label="Shushank Pal home">
            <span>SP</span>
            <strong>Shushank Pal</strong>
          </a>
          <div className="nav-links" aria-label="Primary navigation">
            {["About", "Skills", "Projects", "Education", "Contact"].map((item) => (
              <a className="magnetic" key={item} href={`#${item.toLowerCase()}`}>{item}</a>
            ))}
          </div>
          <button className="icon-button magnetic" type="button" onClick={() => setLight(!light)} aria-label="Toggle dark and light mode">
            {light ? "☾" : "☼"}
          </button>
        </div>
      </nav>

      <main>
        <section id="home" className="hero section">
          <canvas id="three-bg" aria-hidden="true" />
          <div className="hero-copy">
            <p className="eyebrow reveal">Uttar Pradesh, India / Bahra University</p>
            <h1 className="reveal"><span className="gradient-text">Shushank Pal</span></h1>
            <div className="subtitle reveal" aria-label={fullSubtitle}>{typed}<span aria-hidden="true">_</span></div>
            <p className="lead reveal">
              A 17-year-old student developer learning software development and computer science, passionate about coding,
              problem-solving, technology, and becoming a future software engineer.
            </p>
            <div className="hero-actions reveal">
              <a className="button primary magnetic" href="#projects">View Projects</a>
              <a className="button magnetic" href="#contact">Contact Me</a>
            </div>
          </div>

          <div className="profile-shell reveal">
            <TiltCard className="profile-card">
              <div className="avatar">
                <div className="avatar-face">SP</div>
              </div>
              <div className="floating-badge">C++ / CS / Web</div>
              <div className="profile-meta">
                <div className="meta-row"><span>Name</span><strong>Shushank Pal</strong></div>
                <div className="meta-row"><span>Father</span><strong>Mr. Shishupal</strong></div>
                <div className="meta-row"><span>Focus</span><strong>Software Development</strong></div>
              </div>
            </TiltCard>
          </div>
        </section>

        <section id="about" className="section">
          <SectionHead kicker="About" title="Building discipline through code." copy="Shushank is growing as a developer by combining university learning, C++ practice, and hands-on project building." />
          <div className="grid about-grid">
            <div className="glass card intro-card reveal">
              <div>
                <h3>Personal Introduction</h3>
                <p className="section-copy">
                  I am Shushank Pal, a student developer from Uttar Pradesh, India. I enjoy turning ideas into working
                  programs, strengthening my computer science basics, and learning how real software is designed.
                </p>
              </div>
              <div className="grid stats">
                {counters.map(([number, label]) => <Counter key={label} number={number} label={label} />)}
              </div>
            </div>
            <div className="timeline">
              {milestones.map(([year, title, copy]) => (
                <div className="timeline-item reveal" key={title}>
                  <div className="glass card">
                    <p className="eyebrow">{year}</p>
                    <h3>{title}</h3>
                    <p className="section-copy">{copy}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="skills" className="section">
          <SectionHead kicker="Skills" title="Core abilities with momentum." copy="Animated progress, glowing skill cards, and a practical roadmap from C++ fundamentals toward modern software engineering." />
          <div className="grid skills-grid">
            {skills.map(([icon, title, value]) => (
              <TiltCard className="glass card skill-card reveal" key={title}>
                <div className="skill-icon">{icon}</div>
                <h3>{title}</h3>
                <p className="section-copy">{value}% learning confidence</p>
                <div className="bar" data-progress={value}><span /></div>
              </TiltCard>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <SectionHead kicker="Projects" title="Practical systems, polished presentation." copy="Project cards include hover depth, neon previews, GitHub actions, and live demo actions ready for deployment links." />
          <div className="grid projects-grid">
            {projects.map((project) => (
              <TiltCard className="glass card project-card reveal" key={project.title}>
                <div className="project-preview" />
                <h3>{project.title}</h3>
                <p className="section-copy">{project.copy}</p>
                <div className="tags">
                  {project.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
                <div className="contact-actions">
                  <a className="button magnetic" href={project.github} target="_blank" rel="noreferrer" aria-label={`${project.title} GitHub link`}>GitHub</a>
                  <button className="button magnetic" type="button" aria-label={`${project.title} live demo coming soon`}>Live Demo</button>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        <section id="education" className="section">
          <SectionHead kicker="Education" title="University learning, future engineering." copy="A focused academic path supported by programming practice, computer science learning, and technical curiosity." />
          <div className="education-wrap">
            <div className="glass card education-card reveal">
              <p className="eyebrow">Bahra University</p>
              <h3>Bachelor Degree Studies</h3>
              <p className="section-copy">Computer science related learning, programming foundations, operating systems, and software development growth.</p>
            </div>
            <div className="timeline">
              {["Admission", "C++ Foundation", "CS Concepts", "Developer Roadmap"].map((title, index) => (
                <div className="timeline-item reveal" key={title}>
                  <div className="glass card">
                    <h3>{title}</h3>
                    <p className="section-copy">Milestone {index + 1} in the journey toward becoming a skilled software engineer.</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="achievements" className="section">
          <SectionHead kicker="Achievements" title="Progress worth presenting." copy="A clean snapshot of completed learning, academic effort, and consistent problem-solving practice." />
          <div className="grid achievement-grid">
            {achievements.map(([num, title, copy]) => (
              <div className="glass card achievement reveal" key={title}>
                <p className="eyebrow">{num}</p>
                <div>
                  <h3>{title}</h3>
                  <p className="section-copy">{copy}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="contact" className="section">
          <SectionHead kicker="Contact" title="Let us build something." copy="A glassmorphism contact form with animated feedback, social links, and a direct email area." />
          <div className="contact-wrap">
            <div className="glass card reveal">
              <h3>Connect</h3>
              <div className="contact-list">
                <div>Email: shushankpal@example.com</div>
                <a className="magnetic" href="https://github.com/shushank0110-coder/portfolio" target="_blank" rel="noreferrer">GitHub</a>
                <a className="magnetic" href="#">LinkedIn</a>
                <a className="magnetic" href="#">Instagram</a>
              </div>
            </div>
            <form className="glass card form reveal" onSubmit={submitForm}>
              <div className="field">
                <label htmlFor="name">Name</label>
                <input id="name" name="name" placeholder="Your name" required />
              </div>
              <div className="field">
                <label htmlFor="email">Email</label>
                <input id="email" name="email" type="email" placeholder="you@example.com" required />
              </div>
              <div className="field">
                <label htmlFor="message">Message</label>
                <textarea id="message" name="message" placeholder="Tell Shushank about your idea..." required />
              </div>
              <button className="button primary magnetic" type="submit">Send Message</button>
              <div className="success" role="status">{sent ? "Message animation complete. Thank you!" : ""}</div>
            </form>
          </div>
        </section>
      </main>

      <button className="button back-top magnetic" type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>↑</button>
    </>
  );
}

function SectionHead({ kicker, title, copy }) {
  return (
    <div className="section-head reveal">
      <div>
        <p className="eyebrow">{kicker}</p>
        <h2 className="section-title gradient-text">{title}</h2>
      </div>
      <p className="section-copy">{copy}</p>
    </div>
  );
}

function Counter({ number, label }) {
  return (
    <div className="stat">
      <strong data-count={number}>{number}</strong>
      <span>{label}</span>
    </div>
  );
}

function TiltCard({ className, children }) {
  const ref = useRef(null);

  function move(event) {
    const card = ref.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 12;
    const rotateX = ((y / rect.height) - 0.5) * -12;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  }

  function leave() {
    if (ref.current) ref.current.style.transform = "";
  }

  return <div ref={ref} className={className} onMouseMove={move} onMouseLeave={leave}>{children}</div>;
}

function useEffectsAndAnimation() {
  useEffect(() => {
    const lenis = window.Lenis ? new Lenis({ lerp: 0.08, wheelMultiplier: 0.9 }) : null;
    function raf(time) {
      if (lenis) lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    if (window.gsap && window.ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
      gsap.utils.toArray(".reveal").forEach((el) => {
        gsap.to(el, {
          opacity: 1,
          y: 0,
          duration: 0.95,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%" }
        });
      });

      gsap.utils.toArray(".bar").forEach((bar) => {
        const span = bar.querySelector("span");
        gsap.to(span, {
          width: `${bar.dataset.progress}%`,
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: { trigger: bar, start: "top 88%" }
        });
      });

      gsap.to(".progress", {
        width: "100%",
        ease: "none",
        scrollTrigger: { scrub: 0.2, start: 0, end: "max" }
      });
    }

    const cursor = document.querySelector(".cursor");
    const dot = document.querySelector(".cursor-dot");
    const moveCursor = (event) => {
      if (!cursor || !dot) return;
      cursor.style.left = `${event.clientX}px`;
      cursor.style.top = `${event.clientY}px`;
      dot.style.left = `${event.clientX}px`;
      dot.style.top = `${event.clientY}px`;
    };
    window.addEventListener("mousemove", moveCursor);

    const magneticItems = document.querySelectorAll(".magnetic");
    const enter = () => cursor && cursor.classList.add("active");
    const leave = () => cursor && cursor.classList.remove("active");
    magneticItems.forEach((item) => {
      item.addEventListener("mouseenter", enter);
      item.addEventListener("mouseleave", leave);
    });

    const backTop = document.querySelector(".back-top");
    const onScroll = () => {
      if (!backTop) return;
      backTop.classList.toggle("show", window.scrollY > 600);
    };
    window.addEventListener("scroll", onScroll);

    createThreeScene();

    return () => {
      if (lenis) lenis.destroy();
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("scroll", onScroll);
      magneticItems.forEach((item) => {
        item.removeEventListener("mouseenter", enter);
        item.removeEventListener("mouseleave", leave);
      });
    };
  }, []);
}

function createThreeScene() {
  const canvas = document.getElementById("three-bg");
  if (!canvas || !window.THREE) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.z = 4.8;

  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const count = 1400;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 10;
    positions[i + 1] = (Math.random() - 0.5) * 7;
    positions[i + 2] = (Math.random() - 0.5) * 8;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: 0x32d6ff,
    size: 0.018,
    transparent: true,
    opacity: 0.78,
    blending: THREE.AdditiveBlending
  });
  const particles = new THREE.Points(geometry, material);
  scene.add(particles);

  const torus = new THREE.Mesh(
    new THREE.TorusKnotGeometry(1.08, 0.25, 160, 16),
    new THREE.MeshBasicMaterial({ color: 0xa855f7, wireframe: true, transparent: true, opacity: 0.24 })
  );
  torus.position.set(2.8, 0.1, -0.8);
  scene.add(torus);

  const mouse = { x: 0, y: 0 };
  window.addEventListener("mousemove", (event) => {
    mouse.x = (event.clientX / window.innerWidth - 0.5) * 0.4;
    mouse.y = (event.clientY / window.innerHeight - 0.5) * 0.4;
  });

  function resize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  }
  window.addEventListener("resize", resize);

  function animate() {
    particles.rotation.y += 0.0016;
    particles.rotation.x += 0.0006;
    torus.rotation.x += 0.006;
    torus.rotation.y += 0.008;
    camera.position.x += (mouse.x - camera.position.x) * 0.025;
    camera.position.y += (-mouse.y - camera.position.y) * 0.025;
    camera.lookAt(scene.position);
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
