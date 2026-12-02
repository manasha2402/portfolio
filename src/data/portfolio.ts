/**
 * ─────────────────────────────────────────────────────────────
 *  ALL PORTFOLIO CONTENT LIVES IN THIS FILE.
 *  Edit text, links, projects and experience here — no UI changes needed.
 *
 *  Placeholders are marked with `TODO`. Any link left `undefined`
 *  is simply hidden on the site (recruiters never see a broken button).
 * ─────────────────────────────────────────────────────────────
 */

export type Category =
  | "Distributed Systems"
  | "Full-Stack"
  | "AI / ML"
  | "Databases"
  | "Software Design"
  | "Systems"
  | "Embedded / IoT";

export interface Metric {
  value: string;
  label: string;
}

export interface Project {
  slug: string;
  title: string;
  categories: Category[];
  tagline: string;
  summary: string;
  problem?: string;
  approach?: string;
  stack: string[];
  features: string[];
  contributions?: string[];
  metrics?: Metric[];
  findings?: string[];
  concepts?: string[];
  team?: string;
  links: { github?: string; demo?: string };
  /** Screenshots in /public. The first one is used as the card thumbnail. */
  images?: { src: string; alt: string }[];
  /** Which custom visual to render on the case-study page. */
  visual?: "music-architecture";
  featured?: boolean;
  /** Shown in the "Where it began" note rather than the main grid. */
  origin?: boolean;
}

export interface Role {
  title: string;
  start: string;
  end: string;
  bullets: string[];
}

export interface Experience {
  company: string;
  location: string;
  summary?: string;
  roles: Role[];
  stack: string[];
}

// ─── Profile ────────────────────────────────────────────────

export const profile = {
  name: "Manasha Sekar",
  firstName: "Manasha",
  title: "Software Engineer",
  location: "Boston, MA",
  eyebrow: "Software Engineer · Boston, MA",
  headline: "I build software that works, scales and makes a difference.",
  intro:
    "Software engineer and Computer Science graduate student at Northeastern University with professional experience in enterprise applications, full-stack development and cloud-based distributed systems.",
  email: "sekar.ma@northeastern.edu",
  linkedin: "https://www.linkedin.com/in/manashasekar",
  github: "https://github.com/manasha2402" as string | undefined,
  resume: "/Manasha_Sekar_Resume.pdf",
  siteUrl: "https://manashasekar.vercel.app", // TODO: update after deploying
  availability: "Graduating Dec 2026 · Open to full-time SWE roles",
  stats: [
    { value: "2+", label: "Years of industry experience" },
    { value: "3.7", label: "Graduate GPA" },
    { value: "10+", label: "Technical projects" },
  ] as Metric[],
  now: [
    { label: "Studying", value: "MS Computer Science, Northeastern University" },
    { label: "Previously", value: "Associate Developer, Mastech Digital" },
    { label: "Focus", value: "Backend · Distributed systems · Cloud" },
  ],
};

export const about = {
  paragraphs: [
    "I'm a software engineer pursuing my Master's in Computer Science at Northeastern University in Boston. Before grad school I spent nearly three years at Mastech Digital — first as an intern, then as an Associate Developer — building enterprise applications, integrating REST APIs and webhook pipelines, and supporting production systems across multiple client environments.",
    "My work spans full-stack development, cloud computing, conversational AI, databases and distributed systems. I like understanding how systems behave below the application layer: where they slow down, how they fail, and what it takes to make them scale gracefully.",
    "Outside of technology I read (fantasy and psychological thrillers, mostly), paint with acrylics, and run.",
  ],
};

export const expertise: { title: string; body: string }[] = [
  { title: "Full-Stack Development", body: "Responsive React interfaces backed by Node.js, Flask and Spring services." },
  { title: "Distributed Systems", body: "Scalable, fault-tolerant services — circuit breakers, caching, load balancing, 2PC." },
  { title: "Cloud & DevOps", body: "AWS ECS Fargate, ALB and CloudWatch, provisioned as code with Terraform and Docker." },
  { title: "Enterprise Software", body: "Customer-experience solutions on Oracle Cloud for production client environments." },
  { title: "Database Engineering", body: "Relational modeling, normalization, stored procedures, triggers and views." },
  { title: "Applied AI", body: "Conversational AI, computer vision and adversarial search for real interactions." },
];

// ─── Experience ─────────────────────────────────────────────

export const experience: Experience[] = [
  {
    company: "Mastech Digital",
    location: "Chennai, India",
    summary:
      "Enterprise software and customer-experience solutions on Oracle Cloud for clients including BMW, Chewy, Converge, Everise and ATS.",
    roles: [
      {
        title: "Associate Developer",
        start: "Oct 2022",
        end: "Dec 2024",
        bullets: [
          "Developed enterprise applications across multiple client environments on Oracle Cloud, improving issue resolution time by 15% through systematic debugging and production support.",
          "Designed and integrated REST APIs and webhook pipelines using JSON payloads, enabling seamless data exchange between production services.",
          "Built and customized widgets for Oracle Service Cloud Agent Desktop and Customer Portal using JavaScript, PHP, HTML and CSS.",
          "Customized dynamic table displays in Oracle Digital Assistant and policy-driven interview pages in Oracle Intelligent Advisor.",
          "Analyzed and configured dynamic workflow systems and business rules, automating customer-service processing with structured data models.",
        ],
      },
      {
        title: "Software Development Intern",
        start: "Jan 2022",
        end: "Oct 2022",
        bullets: [
          "Built and validated REST API integrations using JSON payloads and tested request/response workflows for production deployments.",
          "Performed API debugging, data validation and backend troubleshooting to ensure accurate communication across services.",
          "Completed professional training in Java, Linux, SQL and Oracle technologies.",
        ],
      },
    ],
    stack: ["JavaScript", "PHP", "SQL", "REST APIs", "Webhooks", "Oracle Service Cloud", "Oracle Digital Assistant", "Oracle Intelligent Advisor", "Oracle Integration Cloud"],
  },
  {
    company: "Internship Studio",
    location: "Remote, India",
    roles: [
      {
        title: "Web Developer Intern",
        start: "Sep 2020",
        end: "Oct 2020",
        bullets: [
          "Developed interactive front-end web applications using React, HTML, CSS and JavaScript with responsive, engaging designs.",
          "Applied React and Redux to build dynamic content, optimizing state management and improving site performance by 35%.",
          "Collaborated with UX designers on wireframes and user flows, and used SoapUI to test and debug web services.",
        ],
      },
    ],
    stack: ["React", "Redux", "JavaScript", "HTML", "CSS", "SoapUI"],
  },
  // TODO: Airports Authority of India internship — add dates and details, then uncomment.
  // {
  //   company: "Airports Authority of India",
  //   location: "Chennai, India",
  //   roles: [{ title: "Intern", start: "TODO", end: "TODO", bullets: ["TODO"] }],
  //   stack: [],
  // },
];

// ─── Projects ───────────────────────────────────────────────
// Order matters: this is the display order.

export const projects: Project[] = [
  {
    slug: "distributed-music-streaming",
    title: "Distributed Music Streaming Simulation",
    categories: ["Distributed Systems", "Systems"],
    tagline: "Spotify-style audio delivery on AWS, load-tested to its breaking point.",
    summary:
      "Two Go microservices on AWS ECS Fargate that simulate real-time audio delivery to up to 1,000 concurrent listeners — built to measure where streaming systems break and how resilience patterns keep them alive.",
    problem:
      "Streaming platforms like Spotify must serve thousands of concurrent audio streams without rebuffering. A listener notices a stall within 200–300 ms, but barely notices a drop from 320 to 128 kbps. We set out to answer three questions with real measurements: how many streams a single Fargate instance can serve before rebuffering, whether adaptive bitrate meaningfully helps under CPU saturation, and whether horizontal scaling is near-linear — and which tier to scale.",
    approach:
      "A Streaming Service and a CDN Cache Service, both in Go, run as ECS Fargate tasks behind an Application Load Balancer with path-based routing and sticky sessions; infrastructure (ALB, ECR, ECS, auto-scaling) is defined in Terraform. The streaming service tries the CDN first with a 500 ms fail-fast timeout and a circuit breaker (5 failures → open for 30 s), falling back to local CPU-bound chunk generation. Adaptive mode drops a stream from 320 to 128 kbps when delivery latency exceeds 300 ms. Locust scenarios drive 300–1,000 concurrent listeners in controlled experiments.",
    stack: ["Go", "AWS ECS Fargate", "Application Load Balancer", "Terraform", "Locust", "Docker"],
    features: [
      "Two Go microservices: Streaming Service and CDN Cache Service",
      "CDN cache pre-populated with 100 songs × 300 chunks at startup",
      "Fail-fast 500 ms timeout and circuit breaker (5 failures → open 30 s) with local fallback",
      "Adaptive bitrate: 320 → 128 kbps when latency exceeds 300 ms (10× less CPU per chunk)",
      "ALB path routing with sticky sessions — required because stream state lives in memory per instance",
      "Failure and latency injection on the CDN for resilience testing",
      "Terraform-provisioned ECS Fargate, ALB, ECR and auto-scaling",
      "Three controlled Locust experiments: breaking point, adaptive bitrate, horizontal scaling",
    ],
    contributions: [
      "Built the CDN Cache Service in Go, including cache pre-population and failure injection",
      "Wrote the Terraform infrastructure and deployed the system on AWS ECS Fargate",
      "Ran the AWS load tests for Experiment 1 (single-instance breaking point)",
      "Owned Experiment 2 end to end — all adaptive-bitrate runs, analysis and charts",
      "Co-designed the Locust scenarios and co-wrote the final report",
    ],
    metrics: [
      { value: "+66%", label: "Throughput with adaptive bitrate (567 vs 342 RPS)" },
      { value: "32%", label: "Lower median latency with adaptive bitrate" },
      { value: "3.5×", label: "RPS scaling 1 → 4 instances at 1,000 users" },
      { value: "0%", label: "HTTP failures across all runs" },
    ],
    findings: [
      "A single 0.25 vCPU Fargate instance serves ~400–500 concurrent streams before p99 latency crosses the 500 ms rebuffer threshold; the CDN is the first bottleneck, tripping the circuit breaker at ~300 users.",
      "Adaptive bitrate on a saturated instance (400 users) cut median latency from 1,000 to 680 ms, cut p99 by 17%, and raised throughput 66% — without increasing failures.",
      "Scaling streaming instances 1 → 2 → 4 at 1,000 users dropped median latency from 2,700 to 580 ms and lifted RPS 339 → 1,187: near-linear on throughput, sub-linear on latency.",
      "Co-scaling the CDN tier (4 + 4) brought median latency to 380 ms — below the rebuffer threshold — showing that which tier you scale matters.",
      "The circuit breaker and local fallback kept HTTP failures at 0% in every run: the system degraded gracefully instead of crashing.",
    ],
    concepts: ["Scalability", "Fault tolerance", "Circuit breaker", "Graceful degradation", "Caching", "Load balancing", "Performance engineering"],
    team: "Team of 2 · CS6650",
    links: { github: "https://github.com/manasha2402/distributed-music-streaming", demo: undefined },
    visual: "music-architecture",
    featured: true,
  },
  {
    slug: "ohsnap",
    title: "OhSnap!",
    categories: ["Full-Stack"],
    tagline: "A community map of hidden-gem photography spots.",
    summary:
      "A collaborative photography platform where photographers discover hidden-gem locations on an interactive map, log shoots with full camera metadata, and find the best spots by style, time of day, season and conditions.",
    problem:
      "Great photo locations live in scattered forum posts and personal notes. Photographers need one place to find spots, know when to shoot them, and learn what gear others used there.",
    approach:
      "A React single-page app (Hooks, React Router, CSS Modules, PropTypes) built with Vite, backed by a Node.js + Express REST API using ES modules and the official MongoDB driver (no Mongoose) on MongoDB Atlas, with session-based authentication. Locations are plotted on an interactive Mapbox map. Deployed on Render.",
    stack: ["React", "Node.js", "Express", "MongoDB Atlas", "Mapbox", "Vite", "REST APIs"],
    features: [
      "Interactive map of photography locations with GPS coordinates, colour-coded by style",
      "Location database: best time of day, seasons, accessibility and sample photos",
      "Shot logging with camera metadata — model, lens, aperture, shutter speed, ISO",
      "Search and filters across locations",
      "Photographer analytics: total shots, favourite gear, keeper ratio, most-visited spots",
      "Session-based user authentication and profiles",
    ],
    contributions: [
      "Built Location CRUD end to end — Express routes and validation in the backend",
      "Implemented search and filtering for locations",
      "Built the LocationForm, LocationList, LocationDetail and Map React components",
      "Shared work on user authentication, navigation and linking photographers to locations",
    ],
    concepts: ["REST API design", "Component architecture", "NoSQL data modeling", "Session auth", "Geospatial UI"],
    team: "Team of 2 · CS5610",
    images: [
      { src: "/projects/ohsnap-map.jpg", alt: "OhSnap map view showing photography locations across the western United States, colour-coded by photography style" },
      { src: "/projects/ohsnap-home.jpg", alt: "OhSnap home page" },
    ],
    links: { github: "https://github.com/ananyaa-mylsamy/oh-snap", demo: "https://ohsnap.onrender.com" },
    featured: true,
  },
  {
    slug: "leafittous",
    title: "Leaf It To Us",
    categories: ["Full-Stack"],
    tagline: "Crowd-sourced plant diagnosis and treatment tracking.",
    summary:
      "A collaborative web app where plant enthusiasts diagnose plant health issues, share treatment solutions, and track recovery — with community success rates for every treatment.",
    problem:
      "When a plant gets sick, advice online is anecdotal and rarely followed up. There's no shared record of which treatments actually worked for which problems.",
    approach:
      "A Node.js + Express backend (ES modules) with the native MongoDB driver and express-session authentication, serving a client-rendered frontend in vanilla JavaScript ES modules, HTML5 and CSS3 — no frameworks. Code quality enforced with ESLint and Prettier; deployed on Render.",
    stack: ["Node.js", "Express", "MongoDB", "JavaScript (ES6)", "HTML5", "CSS3"],
    features: [
      "Disease diagnosis tracker — species, symptoms and photos, with status updates over time",
      "Treatment database with organic/chemical types, instructions and category filters",
      "Apply treatments to diagnoses and log how effective they were",
      "Community success rates for treatments across users",
      "Search across plants and symptoms",
      "Secure signup/login and personal profiles",
    ],
    contributions: [
      "Built the Diagnoses module — Express routes and the frontend diagnosis tracker",
      "Set up the backend foundation: server, database config and auth middleware",
      "Implemented profile data and authentication route updates",
      "Styled the app and added ESLint/Prettier tooling across the codebase",
    ],
    concepts: ["REST API design", "Vanilla JS modules", "Session auth", "MongoDB"],
    team: "Team of 2 · CS5610",
    images: [
      { src: "/projects/leafittous-dashboard.jpg", alt: "Leaf It To Us dashboard with active diagnoses, available treatments and community success rate" },
      { src: "/projects/leafittous-landing.jpg", alt: "Leaf It To Us landing page" },
    ],
    links: { github: "https://github.com/ananyaa-mylsamy/leaf-it-to-us", demo: "https://leafittous.onrender.com" },
    featured: true,
  },
  {
    slug: "triplay-ai",
    title: "TriPlay AI",
    categories: ["AI / ML"],
    tagline: "A game hub exploring three AI paradigms.",
    summary:
      "An AI-powered game hub featuring three AI paradigms, including a Connect Four agent using Minimax with alpha-beta pruning that achieves an 89.3% win rate.",
    problem:
      "Game AI is a compact way to compare very different approaches to intelligence — search, perception and interaction — side by side, with measurable outcomes.",
    approach:
      "Built in Python with Pygame for the interactive interfaces, OpenCV and MediaPipe for computer vision and landmark tracking, and NumPy for game-state computation. The Connect Four opponent uses Minimax search with alpha-beta pruning to cut the search tree.",
    stack: ["Python", "OpenCV", "MediaPipe", "Pygame", "NumPy"],
    features: [
      "Connect Four agent using Minimax with alpha-beta pruning",
      "Computer vision with OpenCV and MediaPipe landmark tracking",
      "Interactive game interfaces built with Pygame",
      "NumPy-based board representation and evaluation",
    ],
    metrics: [
      { value: "89.3%", label: "Connect Four agent win rate" },
      { value: "71%", label: "Fewer search nodes with alpha-beta pruning" },
    ],
    concepts: ["Adversarial search", "Game theory", "Computer vision", "Human-computer interaction"],
    links: { github: undefined /* TODO */ },
    featured: true,
  },
  {
    slug: "sports-league-management",
    title: "Sports League Management System",
    categories: ["Databases", "Full-Stack"],
    tagline: "A relational backbone for registration, scheduling and players.",
    summary:
      "A database-driven application for league registration, scheduling and player management, with a MySQL schema and RESTful APIs in Flask.",
    problem:
      "League operations — teams, players, fixtures and results — are deeply relational, and inconsistent data quickly breaks schedules and standings.",
    approach:
      "Designed a normalized MySQL schema and pushed integrity rules into the database with stored procedures, triggers and views, then exposed CRUD operations through a Flask REST API built with object-oriented design.",
    stack: ["Python", "Flask", "MySQL", "SQL"],
    features: [
      "Normalized relational schema for leagues, teams, players and matches",
      "CRUD operations and RESTful APIs in Flask",
      "Stored procedures, triggers and SQL views",
      "Data integrity and consistency enforced at the database layer",
    ],
    concepts: ["Normalization", "Relational modeling", "Database automation", "Backend development"],
    links: { github: undefined /* TODO */ },
  },
  {
    slug: "distributed-transactions",
    title: "Distributed Transaction & Queue Management",
    categories: ["Distributed Systems"],
    tagline: "Two-phase commit and optimistic concurrency, from scratch.",
    summary:
      "An academic distributed systems project exploring transaction coordination and consistency across distributed participants.",
    // TODO: add language, architecture and implemented features from the PA3 repo.
    stack: ["Two-phase commit", "Optimistic concurrency"],
    features: [
      "Two-phase commit protocol with prepare, commit and abort phases",
      "Transaction manager coordinating distributed participants",
      "Optimistic concurrency control",
      "Distributed queue management",
      "Transaction failure handling",
    ],
    concepts: ["Distributed coordination", "Consistency", "Transaction management"],
    links: { github: undefined /* TODO */ },
  },
  {
    slug: "virtual-calendar",
    title: "Virtual Calendar Application",
    categories: ["Software Design"],
    tagline: "Multi-calendar scheduling with clean separation of concerns.",
    summary:
      "A calendar manager supporting multiple calendars, recurring events, conflict detection and time zones, with both a command-line and a Java Swing interface.",
    stack: ["Java", "Java Swing", "CSV"],
    features: [
      "Create and manage multiple calendars and events",
      "Recurring event scheduling",
      "Event conflict detection and availability checks",
      "Time zone management",
      "CSV export",
      "Command-line interface and Swing GUI over a shared model",
    ],
    concepts: ["Object-oriented design", "MVC / separation of concerns", "Date & time handling"],
    links: { github: undefined /* TODO */ },
  },
  {
    slug: "go-context-switching",
    title: "Go Context-Switching Analysis",
    categories: ["Systems"],
    tagline: "Measuring the Go scheduler, one million handoffs at a time.",
    summary:
      "Performance experiments on goroutine handoffs to understand context-switching behaviour in the Go runtime under different GOMAXPROCS settings.",
    stack: ["Go", "Goroutines", "Channels", "GOMAXPROCS"],
    features: [
      "Simulated one million goroutine handoffs over channels",
      "Compared single-processor vs default runtime configurations",
      "Benchmarked execution time across GOMAXPROCS settings",
    ],
    metrics: [
      { value: "154–156 ms", label: "With GOMAXPROCS(1)" },
      { value: "151–152 ms", label: "With default settings" },
    ],
    concepts: ["Concurrency", "Runtime scheduling", "Benchmarking"],
    links: { github: undefined /* TODO */ },
  },
  {
    slug: "crypto-price-prediction",
    title: "Cryptocurrency Price Prediction",
    categories: ["AI / ML"],
    tagline: "Forecasting a volatile market from historical data.",
    summary:
      "Machine learning techniques for predicting cryptocurrency prices from historical market data.",
    // TODO: add algorithms, dataset, libraries and accuracy.
    stack: ["Python", "Machine learning"],
    features: [
      "Historical market data analysis and preprocessing",
      "Feature engineering on time-series data",
      "Predictive modeling and evaluation",
    ],
    concepts: ["Time series", "Feature engineering", "Model evaluation"],
    links: { github: undefined /* TODO */ },
  },
  {
    slug: "car-plate-detection",
    title: "Car Plate Detection",
    categories: ["AI / ML", "Embedded / IoT"],
    tagline: "License plate detection on a Raspberry Pi.",
    summary:
      "A vehicle license plate detection system combining image processing with embedded computing on a Raspberry Pi.",
    stack: ["Python", "Raspberry Pi", "Image processing"],
    features: [
      "Image acquisition and processing",
      "License plate detection",
      "Python automation on embedded hardware",
    ],
    concepts: ["Computer vision", "Embedded systems"],
    links: { github: undefined /* TODO */ },
  },
  {
    slug: "iot-water-monitoring",
    title: "IoT Water Monitoring System",
    categories: ["Embedded / IoT"],
    tagline: "Hackathon finalist — remote water monitoring over GSM.",
    summary:
      "An IoT water monitoring solution using GSM communication for remote monitoring. Selected as a hackathon finalist at Jain University.",
    stack: ["IoT", "GSM"],
    features: ["Sensor-based water monitoring", "Remote alerts over GSM", "Hackathon finalist at Jain University"],
    concepts: ["IoT architecture", "Remote monitoring", "Embedded systems"],
    links: {},
  },
  {
    slug: "json-validator",
    title: "JSON Validator",
    categories: ["Software Design"],
    tagline: "A from-scratch JSON syntax validator in Java.",
    summary: "A Java application that validates structured input against JSON syntax rules.",
    stack: ["Java", "JDK 11"],
    features: ["Parsing and syntax validation", "Clear error reporting with exception handling"],
    concepts: ["Parsing", "Input validation", "Object-oriented programming"],
    links: { github: undefined /* TODO */ },
  },
  {
    slug: "gomoku",
    title: "Gomoku",
    categories: ["Software Design"],
    tagline: "Where it began.",
    summary:
      "A Gomoku board game written in C++ in high school — the project that started my interest in programming and logical problem-solving.",
    stack: ["C++"],
    features: ["Two-player board game logic", "Win detection across rows, columns and diagonals"],
    links: {},
    origin: true,
  },
];

// ─── Skills ─────────────────────────────────────────────────

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Java", "Python", "Go", "JavaScript", "SQL", "C", "C++", "Kotlin", "PHP", "Bash", "HTML", "CSS"] },
  { group: "Frameworks", items: ["React", "Node.js", "Flask", "Spring", "REST APIs", "Java Swing"] },
  { group: "Databases", items: ["MySQL", "PostgreSQL", "Oracle Database", "Relational design"] },
  { group: "Cloud & DevOps", items: ["AWS ECS Fargate", "ALB", "CloudWatch", "Oracle Cloud Infrastructure", "Docker", "Terraform", "Git", "Linux"] },
  { group: "Testing", items: ["JUnit", "Mockito", "Cypress", "Locust"] },
  { group: "Enterprise", items: ["Oracle Service Cloud", "Oracle Digital Assistant", "Oracle Intelligent Advisor", "Oracle Integration Cloud"] },
  { group: "Distributed systems", items: ["Microservices", "Caching", "Concurrency", "Load balancing", "Fault tolerance", "Two-phase commit"] },
  { group: "Foundations", items: ["Data structures", "Algorithms", "Object-oriented design", "Complexity analysis"] },
];

// ─── Education ──────────────────────────────────────────────

export const education = [
  {
    school: "Northeastern University",
    degree: "Master of Science in Computer Science",
    location: "Boston, MA",
    dates: "Expected Dec 2026",
    detail: "GPA 3.7 / 4.0",
    courses: [
      "Building Scalable Distributed Systems",
      "Algorithms",
      "Programming Design Paradigm",
      "Foundations of Artificial Intelligence",
      "Web Development",
      "Database Management Systems",
      "Human-Computer Interaction",
    ],
  },
  {
    school: "St. Joseph's College of Engineering",
    degree: "Bachelor of Engineering in Computer Science",
    location: "Tamil Nadu, India",
    dates: "Graduated 2022",
    detail: "Achiever's Day Award",
    courses: ["Technical competitions & hackathons", "Machine learning, IoT and image-processing projects"],
  },
];

// ─── Awards & community ─────────────────────────────────────

export const awards = [
  { title: "Achiever's Day Award", body: "Recognized among roughly the top 5% of students for academic performance." },
  { title: "Hackathon Finalist", body: "Jain University — for an IoT-based water monitoring system." },
  { title: "Paper Presentation Winner", body: "Won a technical paper presentation competition." },
  { title: "3.7 Graduate GPA", body: "Master of Science in Computer Science, Northeastern University." },
];

export const volunteering = {
  title: "Team Leader, Northeastern University Fall Service Day",
  location: "Boston, MA",
  body: "Co-led a team of student volunteers at Titus Sparrow Park with the Friends of Titus Sparrow Park — organizing check-in and transport, and directing park cleanup, garden-bed maintenance and mulching.",
};

export const interests = [
  { title: "Reading", body: "Fiction, fantasy and psychological thrillers." },
  { title: "Painting", body: "Acrylics and illustration." },
  { title: "Running", body: "Running and fitness keep me thinking clearly." },
  { title: "Making things", body: "Digital content and hands-on experiments with new tech." },
];
