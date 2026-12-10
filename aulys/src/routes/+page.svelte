<script>
  import "@fortawesome/fontawesome-free/css/all.min.css";
  import { onMount } from "svelte";
  import * as skinview3d from "skinview3d";
  import skin from "$lib/images/skin.png";

  import velo from "$lib/images/velo.jpg";
  import velo2 from "$lib/images/velo2.jpg";

  let greeting = "Bonjour";
  const currentHour = new Date().getHours();

  if (currentHour >= 18 || currentHour < 6) {
    greeting = "Bonsoir";
  }

  onMount(() => {
    const canvas = document.getElementById("skin_container");
    if (!(canvas instanceof HTMLCanvasElement)) return;

    const skinViewer = new skinview3d.SkinViewer({
      canvas,
      width: 400,
      height: 400,
      skin,
    });

    skinViewer.loadCape(null);
    skinViewer.fov = 60;
    skinViewer.zoom = 0.8;
    skinViewer.autoRotate = true;
    skinViewer.animation = new skinview3d.IdleAnimation();
    skinViewer.animation.speed = 1;
  });
</script>

<div class="pat-bg"></div>

<header id="hero" class="hero">
  <div class="hero-content flex-col gap-8 text-center lg:flex-row lg:text-left">
    <canvas id="skin_container" aria-label="Animated avatar"></canvas>
    <div class="hero-copy">
      <h1 class="font-bold">{greeting}</h1>
      <p class="hero-lead">
        Aulys VINAY, fourth-year engineering student at Mines of Albi, France
      </p>
      <p class="hero-description">
        I am following a five-year master's-level programme in general
        engineering, with a focus on data science and mechanics
      </p>
    </div>
  </div>
  <nav class="section-nav" aria-label="Page sections">
    <ul class="menu menu-horizontal">
      <li><a href="#profile">Profile</a></li>
      <li><a href="#projects">Projects</a></li>
      <li><a href="#background">Background</a></li>
      <li><a href="#skills">Skills</a></li>
      <li><a href="#bikepacking">Bikepacking</a></li>
      <li><a href="#interests">Interests</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>
  </nav>
</header>

<main id="boiboites">
  <section id="profile" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">👤</span> Profile</h2>
    </div>
    <div class="profile-grid">
      <article class="subcard card rounded-box">
        <p class="card-label">Programme</p>
        <h3>General engineering</h3>
        <p>
          I am on my fourth year of a five-year master's-level programme at
          Mines of Albi, in the south of France.
        </p>
        <p>
          My two years of preparation class (prépa, bachelors level) in
          fundamental science, combined with the engineering school curriculum,
          have provided me with a solid foundation in mathematics, physics,
          mechanics, and computer science.
        </p>
      </article>
      <article class="subcard card rounded-box">
        <p class="card-label">Focus</p>
        <h3>Data science & mechanics</h3>
        <p>
          During my 4th year of engineering school, and especially during my
          exchange semester at IIT Madras (India), I have been focusing on data
          science, machine learning, and mechanics.
        </p>
        <p>
          Courses in Machine Learning and Finite Element Analysis at IIT Madras
          gave me a complementary perspective on data science and mechanics
          compared tç what I study in France
        </p>
      </article>
      <article class="subcard card rounded-box">
        <p class="card-label">Courses</p>
        <h3>IIT Madras, August–December 2026</h3>
        <p>
          Machine Learning (PCA, clustering, regression, classification), Finite
          Element Analysis (Abaqus, MATLAB, Python), General Astrophysics (for
          personnal fun), and Indian Knowledge Systems leadership.
        </p>
        <h3>IMT Mines Albi, 2025–2028</h3>
        <p>
          General engineering: mechanics, thermodynamics, chemistry, numerical
          computing, production and project management, and innovation. Parallel
          physics courses at University cover optics, relativistic mechanics,
          plasma physics, electronics, filtering, and C language.
        </p>
        <h3>Preparatory Class, 2023–2025</h3>
        <p>
          Intensive training in mathematics and physical modeling, developing
          rigor, reasoning, perseverance, and resilience.
        </p>
      </article>
    </div>
  </section>

  <section id="projects" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">🛠️</span> Projects</h2>
    </div>
    <div class="project-grid">
      <article class="subcard project-card card rounded-box">
        <p class="card-label">Research project</p>
        <h3>TIPE</h3>
        <p>
          TIPE stands for "Travail d'initiative personnelle encadré". It is a
          preparation class oral exam based on a research project.
        </p>
        <p>
          I chose to pursue mine on the analog solving of ordinary differential
          equations, using electronic circuits (and LEGOs).
        </p>
        <a class="link link-primary card-link" href="/tipe">
          Visit the TIPE page
        </a>
      </article>

      <article class="subcard project-card card rounded-box">
        <p class="card-label">Machine learning</p>
        <h3>Spam filter</h3>
        <p>
          As a last assignment for the Machine Learning course at IIT Madras, I
          trained two simple algorithms (Perceptron and Naive Bayes) written
          from scratch in Python, to classify mails as spam or non-spam.
        </p>
        <p>
          On the test dataset, Perceptron had 98.85% accuracy and Bayes 97.04%.
        </p>
        <a
          class="link link-primary card-link"
          href="https://github.com/AulysV/spam"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"
          ></i> Visit the GitHub
        </a>
      </article>

      <article class="subcard project-card card rounded-box">
        <p class="card-label">Web development</p>
        <h3>This website</h3>
        <p>
          A personal website built with Svelte (JS framework), with interactive
          pages and a responsive layout.
        </p>
        <p>This project started as a draft to explore web development.</p>
        <a
          class="link link-primary card-link"
          href="https://github.com/AulysV/aulysv.github.io"
          target="_blank"
          rel="noopener noreferrer"
        >
          <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"
          ></i> Visit the GitHub
        </a>
      </article>

      <article class="subcard project-card in-progress card rounded-box">
        <p class="card-label">Work in progress</p>
        <h3>NASA's CMAPSS data</h3>
        <p>
          Exploring NASA's CMAPSS simulated turbofan-engine data to predict
          remaining useful life from sensor readings.
        </p>
        <a
          class="link link-primary card-link"
          href="https://data.nasa.gov/dataset/cmapss-jet-engine-simulated-data"
          target="_blank"
          rel="noopener noreferrer"
        >
          Dataset: NASA CMAPSS <i
            class="fa-solid fa-arrow-up-right-from-square"
            aria-hidden="true"
          ></i>
        </a>
      </article>
    </div>
  </section>

  <!-- <section id="background" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">🧭</span> Background</h2>
    </div>
    <ul
      class="timeline timeline-snap-icon max-md:timeline-compact timeline-vertical"
    >
      <li>
        <div class="timeline-middle">
          <i class="fa-solid fa-circle-dot"></i>
        </div>
        <div class="timeline-start mb-8 md:text-end">
          <p class="card-label">2026 - Exchange semester</p>
          <h3>Indian Institute of Technology Madras</h3>
          <p></p>
        </div>
        <hr />
      </li>
      <li>
        <hr />
        <div class="timeline-middle">
          <i class="fa-solid fa-circle-dot"></i>
        </div>
        <div class="timeline-end mb-8">
          <p class="card-label">2025 to 2028 - Engineering school</p>
          <h3>Mines Albi</h3>
          <p>General engineering · Dates and details to be added</p>
        </div>
        <hr />
      </li>
      <li>
        <hr />
        <div class="timeline-middle">
          <i class="fa-solid fa-circle-dot"></i>
        </div>
        <div class="timeline-start mb-8 md:text-end">
          <p class="card-label">2022 to 2024 - Preparatory classes</p>
          <h3>Classe préparatoire</h3>
          <p>School, track and dates to be added</p>
        </div>
        <hr />
      </li>
      <li>
        <hr />
        <div class="timeline-middle">
          <i class="fa-solid fa-circle-dot"></i>
        </div>
        <div class="timeline-end mb-8">
          <p class="card-label">2010 to 2021 - School</p>
          <h3>Experiences & activities</h3>
          <p>Add internships, work experience and other milestones here.</p>
        </div>
      </li>
    </ul>
  </section> -->

  <section id="skills" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">🧰</span> Skills</h2>
    </div>
    <div class="skills-grid">
      <article class="subcard card rounded-box">
        <p class="card-label">Engineering & computing</p>
        <h3>Technical skills</h3>
        <ul class="technical-skills">
          <li class="technical-skill-row">
            Data & computing
            <div class="skill-tags">
              <span>Python</span><span>NumPy</span><span>SciPy</span>
              <span>Matplotlib</span><span>MATLAB</span><span>SQL</span>
              <span>Finite element analysis</span><span>Abaqus</span>
            </div>
          </li>
          <li class="technical-skill-row">
            Engineering & development
            <div class="skill-tags">
              <span>C</span><span>HTML</span><span>CSS</span><span
                >JavaScript</span
              >
              <span>Git/GitHub</span><span>Linux</span><span>Bash</span>
              <span>SSH</span><span>Docker</span><span>Red Hat</span>
              <span>Debian</span>
            </div>
          </li>
          <li class="technical-skill-row">
            Writing & tools
            <div class="skill-tags">
              <span>Typst</span><span>Markdown</span><span>LaTeX</span>
              <span>VS Code</span>
            </div>
          </li>
          <li class="technical-skill-row">
            Design & creation
            <div class="skill-tags">
              <span>3D modeling</span><span>Blender</span>
              <span>Music notation & editing</span><span>MuseScore</span>
              <span>Graphic design</span>
            </div>
          </li>
        </ul>
      </article>
      <article class="subcard card rounded-box">
        <p class="card-label">Communication</p>
        <h3>Languages</h3>
        <div class="language-list">
          <div>
            <span>French</span><span class="level-placeholder">Native</span>
          </div>
          <div>
            <span>English</span><span class="level-placeholder">Fluent</span>
          </div>
          <div>
            <span>Tamil</span><span class="level-placeholder">Fluent</span>
          </div>
          <div>
            <span>German, Arabic</span><span class="level-placeholder"
              >Beginner</span
            >
          </div>
        </div>
      </article>
    </div>
  </section>

  <section id="bikepacking" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">🚲</span> Bikepacking</h2>
    </div>
    <div class="bikepacking-content">
      <div class="bike-photo-placeholder">
        <img src={velo} alt="A bicycle used for bikepacking" />
      </div>
      <div class="bike-details">
        <h3>Routes, rides & stories</h3>
        <p>
          A space for bikepacking trips, route maps, GPX tracks, photos and ride
          stats.
        </p>
        <div class="stats-grid" aria-label="Ride statistics to add">
          <div class="stat-card">
            <span>Distance</span><strong>— km</strong>
          </div>
          <div class="stat-card">
            <span>Elevation</span><strong>— m</strong>
          </div>
          <div class="stat-card"><span>Duration</span><strong>—</strong></div>
        </div>
        <p class="small-note">Add a GPX file or route map when ready.</p>
      </div>
    </div>
  </section>

  <section id="interests" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">✨</span> Personal interests</h2>
    </div>
    <div class="interest-grid">
      <article class="interest-card card rounded-box">
        <h3>🎵 Music</h3>
        <p>To come</p>
      </article>
      <article class="interest-card card rounded-box">
        <h3>✏️ Drawing</h3>
        <p>To come</p>
      </article>
      <article class="interest-card card rounded-box">
        <h3>🌍 Travel</h3>
        <p>To come</p>
      </article>
      <article class="interest-card card rounded-box">
        <h3>📷 Photography</h3>
        <p>To come</p>
      </article>
    </div>
  </section>

  <section id="contact" class="panel card rounded-box">
    <div class="section-heading">
      <h2><span aria-hidden="true">✉️</span> Contact</h2>
    </div>
    <p class="contact-copy">
      For opportunities, collaborations or just to say hello.
    </p>
    <a class="btn btn-primary contact-button" href="mailto:contact@aulysv.fr">
      <i class="fa-solid fa-envelope" aria-hidden="true"></i>
      contact@aulysv.fr
    </a>
  </section>
</main>

<style>
  #hero {
    min-height: 100svh;
    padding: 3rem 0 5rem;
    position: relative;
  }

  #hero h1 {
    margin: 0;
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    line-height: 1.1;
  }

  .hero-content {
    width: min(100%, 1100px);
    box-sizing: border-box;
    padding-inline: 1.5rem;
  }

  #skin_container {
    display: block;
    width: min(100%, 400px);
    height: auto;
  }

  .hero-copy {
    max-width: 650px;
  }

  .hero-lead {
    margin: 1.2rem 0 0.5rem;
    font-size: 1.25rem;
    font-weight: 600;
  }

  .hero-description {
    max-width: 58ch;
    opacity: 0.82;
  }

  .card-label {
    margin: 0;
    color: oklch(var(--bc) / 0.7);
    font-size: 1rem;
    font-weight: 500;
  }

  .section-nav {
    display: flex;
    width: min(calc(100% - 3rem), 1400px);
    box-sizing: border-box;
    position: absolute;
    bottom: 1.25rem;
    left: 50%;
    z-index: 1;
    min-height: 4rem;
    height: 4rem;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 3px solid rgba(0, 0, 0, 0.4);
    border-radius: 0.6rem;
    background: rgba(43, 43, 43, 0.137);
    transform: translateX(-50%);
  }

  .section-nav :global(.menu) {
    display: flex;
    width: 100%;
    height: 100%;
    min-height: 100%;
    flex-direction: row;
    flex-wrap: wrap;
    align-items: center;
    align-content: center;
    justify-content: center;
    gap: 0.25rem;
    padding: 0;
    margin: 0 auto;
  }

  .section-nav :global(.menu li > a) {
    display: flex;
    min-height: 0;
    height: 2.5rem;
    align-items: center;
    justify-content: center;
    line-height: 1;
  }

  #boiboites {
    display: grid;
    width: min(calc(100% - 3rem), 1400px);
    gap: 1.15rem;
    margin: 0 auto 3rem;
  }

  .panel {
    display: block;
    min-width: 0;
    padding: clamp(1.25rem, 3vw, 2.5rem);
    border: 3px solid rgba(0, 0, 0, 0.4);
    border-radius: 0.6rem;
    background: rgba(43, 43, 43, 0.137);
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.08);
    scroll-margin-top: 5rem;
  }

  .subcard,
  .interest-card {
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 0.5rem;
    background: rgba(0, 0, 0, 0.12);
  }

  .section-heading {
    margin-bottom: 1rem;
  }

  .section-heading h2 {
    margin: 0;
    font-size: 2rem;
    font-weight: 700;
  }

  .section-heading h2 span {
    margin-right: 0.35rem;
    font-size: 1.65rem;
  }

  .profile-grid,
  .project-grid,
  .skills-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 1rem;
  }

  .project-grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }

  .skills-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .subcard {
    min-width: 0;
    padding: 1.25rem;
  }

  .subcard h3,
  .interest-card h3,
  .bike-details h3 {
    margin: 0.3rem 0 0.65rem;
    font-size: 1.2rem;
    font-weight: 600;
  }

  .subcard p:not(.card-label),
  .interest-card p,
  .bike-details > p {
    margin: 0;
    opacity: 0.8;
  }

  .subcard p:not(.card-label) + p:not(.card-label) {
    margin-top: 0.75rem;
  }

  .project-card {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 0.65rem;
  }

  .project-card .card-label {
    margin: 0;
  }

  .card-link {
    margin-top: auto;
    padding-top: 0.5rem;
    text-underline-offset: 0.2em;
  }

  .result-placeholder,
  .muted-link {
    color: oklch(var(--bc) / 0.65);
    font-size: 0.88rem;
  }

  .result-placeholder {
    display: flex;
    align-items: center;
    gap: 0.55rem;
    padding-top: 0.2rem;
  }

  .project-card.in-progress {
    border-style: dashed;
    border-width: 0.5px;
    border-color: rgba(220, 220, 220, 0.55);
  }

  .timeline {
    width: 100%;
    margin: 0;
  }

  .timeline h3 {
    margin: 0.25rem 0 0.4rem;
    font-size: 1.2rem;
    font-weight: 600;
  }

  .timeline p:not(.card-label) {
    margin: 0;
    opacity: 0.76;
  }

  .timeline-middle {
    color: oklch(var(--p));
  }

  #hero,
  #boiboites,
  .section-nav {
    font-family: "Fira Sans", "Inter", sans-serif;
  }

  #hero :global(h1),
  #boiboites :global(h2),
  #boiboites :global(h3) {
    font-family: "Fira Sans", "Inter", sans-serif;
  }

  .tag-list {
    display: flex;
    flex-wrap: wrap;
    gap: 0.55rem;
    margin-top: 1rem;
  }

  .small-note {
    margin-top: 1rem !important;
    font-size: 0.88rem;
  }

  .language-list {
    display: grid;
    gap: 0.75rem;
    margin-top: 1rem;
  }

  .technical-skills {
    display: grid;
    gap: 0.8rem;
    margin: 1rem 0 0;
    padding: 0;
    list-style: none;
  }

  .technical-skill-row {
    display: grid;
    grid-template-columns: minmax(9rem, 0.8fr) minmax(0, 1.5fr);
    align-items: start;
    gap: 0.75rem;
    padding-bottom: 0.75rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .skill-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }

  .skill-tags span {
    padding: 0.15rem 0.5rem;
    border: 1px solid oklch(var(--bc) / 0.16);
    border-radius: 9999px;
    color: oklch(var(--bc) / 0.8);
    font-size: 0.82rem;
    line-height: 1.4;
  }

  .language-list > div:not(.language-placeholder) {
    display: flex;
    justify-content: space-between;
    gap: 1rem;
    padding-bottom: 0.6rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  }

  .level-placeholder,
  .language-placeholder {
    color: oklch(var(--bc) / 0.6);
    font-size: 0.9rem;
  }

  .bikepacking-content {
    display: grid;
    grid-template-columns: minmax(180px, 0.8fr) minmax(0, 2fr);
    gap: 1.25rem;
  }

  .bike-photo-placeholder {
    min-height: 220px;
    overflow: hidden;
    border: 1px solid oklch(var(--bc) / 0.12);
    border-radius: 0.5rem;
    background: rgba(43, 43, 43, 0.2);
  }

  .bike-photo-placeholder img {
    width: 100%;
    height: 100%;
    min-height: 220px;
    display: block;
    object-fit: cover;
  }

  .bike-details {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  .stats-grid {
    display: grid;
    width: 100%;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0.75rem;
    margin-top: 1.25rem;
  }

  .stat-card {
    display: flex;
    min-width: 0;
    flex-direction: column;
    gap: 0.35rem;
    padding: 0.9rem;
    border: 1px solid oklch(var(--bc) / 0.12);
    border-radius: 0.5rem;
    background: rgba(43, 43, 43, 0.137);
  }

  .stat-card span {
    color: oklch(var(--bc) / 0.65);
    font-size: 0.83rem;
  }

  .stat-card strong {
    font-size: 1.2rem;
  }

  .interest-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 1rem;
  }

  .interest-card {
    padding: 1.25rem;
  }

  .interest-card h3 {
    margin-top: 0.8rem;
  }

  .contact-copy {
    margin: 0;
    opacity: 0.8;
  }

  .contact-button {
    align-self: flex-start;
    margin-top: 1rem;
  }

  @media (max-width: 1100px) {
    .project-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .profile-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    .interest-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 700px) {
    #boiboites {
      width: min(calc(100% - 1rem), 1400px);
      gap: 0.75rem;
    }

    #hero {
      padding: 3rem 0 5rem;
    }

    .hero-content {
      padding-inline: 1rem;
    }

    #skin_container {
      width: min(72vw, 280px);
    }

    .section-nav {
      min-height: 3.5rem;
      height: auto;
      bottom: 0.75rem;
      width: calc(100% - 1rem);
      padding: 0.25rem;
      box-sizing: border-box;
    }

    .section-nav :global(.menu li > a) {
      height: 2.25rem;
      padding: 0.5rem 0.65rem;
    }

    .panel {
      scroll-margin-top: 1rem;
    }

    .profile-grid,
    .project-grid,
    .skills-grid,
    .bikepacking-content,
    .interest-grid {
      grid-template-columns: minmax(0, 1fr);
    }

    .technical-skill-row {
      grid-template-columns: minmax(0, 1fr);
      gap: 0.4rem;
    }

    .bike-photo-placeholder {
      min-height: 180px;
    }

    .stats-grid {
      gap: 0.45rem;
    }

    .stat-card {
      padding: 0.65rem;
    }
  }
</style>
