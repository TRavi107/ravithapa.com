export const site = {
  name: "Ravi Thapa",
  role: "Technical Project Manager & Cloud Engineer",
  github: "https://github.com/TRavi107",
  linkedin: "https://www.linkedin.com/in/ravi-thapa-314325235/",
};

export const contacts = [
  { name: "LinkedIn", text: "Send me a message", href: site.linkedin },
  { name: "GitHub", text: "See my code", href: site.github },
];

export const menu = [
  { label: "Work", href: "/projects/" },
  { label: "Experience", href: "/experience/" },
  { label: "Stack", href: "/stack/" },
  { label: "Lab", href: "/lab/" },
  { label: "Blog", href: "/blog/" },
  { label: "Terminal", href: "/terminal/" },
  { label: "Contact", href: "/contact/" },
];

export const profile = [
  { key: "role", value: "technical project manager" },
  { key: "also", value: "cloud engineer" },
  { key: "leads", value: "a team of 25+ people" },
  { key: "runs", value: "AWS, Terraform, Linux" },
  { key: "secures", value: "gitleaks, CodeQL, Trivy, cosign" },
  { key: "learning", value: "observability, ECS, Kubernetes" },
  { key: "side", value: "slot maths, games" },
];

export const stats = [
  { value: "25+", label: "People in the largest team I led" },
  { value: "4", label: "Companies" },
  { value: "AWS", label: "Solutions Architect Associate" },
];

export const jobs = [
  {
    when: "Feb 2025 to now",
    company: "Gamemano",
    role: "Project Manager and Cloud Infrastructure Engineer",
    points: [
      "Led a team of 25+ delivering a game and its server",
      "Run multi-account AWS with least-privilege IAM for two products",
      "Built Terraform modules that turn a new whitelabel setup into one command",
      "Automated office-hours environments that shut down at night to cut idle cost",
    ],
  },
  {
    when: "Dec 2023 to Feb 2025",
    company: "Veda Studios",
    role: "Associate Project Manager",
    points: ["Led 15+ developers building multiplayer games, from requirements to release"],
  },
  {
    when: "Apr 2023 to Jul 2024",
    company: "Freelance",
    role: "Unity Developer",
    points: ["Built one mobile app hosting 25+ games, loaded from remote storage to keep it small"],
  },
  {
    when: "Jun to Dec 2023",
    company: "Yarsa Labs",
    role: "Game Developer",
    points: [
      "Built a Ludo bot that adapts to the player, and prototyped a new multiplayer network layer",
    ],
  },
  {
    when: "Jun 2022 to Apr 2023",
    company: "Red Tail Fox",
    role: "Unity Developer",
    points: ["Shipped 25+ games and trained new joiners"],
  },
];

export const credentials = [
  { name: "AWS Certified Solutions Architect, Associate", detail: "August 2026" },
  { name: "BE in Computer Engineering", detail: "Kantipur Engineering College, 2018 to 2023" },
];

export const stack = [
  { name: "Leading work", tools: ["Scrum", "Technical scoping", "Client communication"] },
  { name: "Cloud and IaC", tools: ["AWS", "IAM", "Terraform", "Cloudflare Tunnel"] },
  { name: "Delivery", tools: ["GitHub Actions", "Docker", "GHCR"] },
  { name: "Security", tools: ["CodeQL", "gitleaks", "Trivy", "SBOM", "cosign"] },
  { name: "Systems", tools: ["Linux", "Nginx", "DNS"] },
  { name: "Programming", tools: ["Python", "C++", "C#", "JavaScript"] },
];
