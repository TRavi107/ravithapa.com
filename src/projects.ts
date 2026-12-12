export const categories = {
  featured: "Featured",
  all: "All",
  lead: "Leadership",
  infra: "Infrastructure",
  side: "Maths and games",
};

export interface Project {
  title: string;
  category: "lead" | "infra" | "side";
  status: "Done" | "Ongoing" | "In progress" | "Sample";
  featured?: boolean;
  flow: string[];
  text: string;
  tools: string[];
  href?: string;
}

const real: Project[] = [
  {
    title: "Game and server delivery",
    category: "lead",
    status: "Ongoing",
    featured: true,
    flow: ["25+ people", "game", "server"],
    text: "Project manager for a slot game and the server behind it at Gamemano.",
    tools: ["Scrum", "Technical scoping", "AWS"],
  },
  {
    title: "Multiplayer game teams",
    category: "lead",
    status: "Done",
    featured: true,
    flow: ["15+ developers", "requirements", "release"],
    text: "Led the developers building multiplayer games at Veda Studios, from requirements to release.",
    tools: ["Scrum", "Client communication"],
  },
  {
    title: "Salon platform: DevSecOps pipeline",
    category: "infra",
    status: "Done",
    featured: true,
    flow: ["build", "scan", "push", "sign"],
    text: "CI that tests, scans and signs every image of a booking app, then publishes it with a list of what is inside.",
    tools: ["GitHub Actions", "Docker", "Trivy", "cosign"],
    href: "/projects/salon/",
  },
  {
    title: "Homelab server",
    category: "infra",
    status: "In progress",
    flow: ["Cloudflare Tunnel", "Ubuntu", "Docker"],
    text: "A small server at home to host my projects, set up with Ansible.",
    tools: ["Linux", "Ansible", "Cloudflare Tunnel"],
  },
  {
    title: "This website",
    category: "infra",
    status: "In progress",
    flow: ["Astro", "image", "homelab"],
    text: "A static site that will go through the same checks as the salon app before it goes live.",
    tools: ["Astro", "nginx", "GitHub Actions"],
  },
  {
    title: "Slot maths optimiser",
    category: "side",
    status: "Done",
    flow: ["genetic algorithm", "reel strips", "simulator"],
    text: "Searches for reel strips that hit a target return, checked by a multithreaded C++ simulator.",
    tools: ["C++", "Python", "Monte Carlo"],
  },
];

const sample = (title: string, flow: string[], tools: string[]): Project => ({
  title,
  category: "side",
  status: "Sample",
  flow,
  text: "Placeholder until the real one is picked.",
  tools,
});

// local only, never built
const samples = import.meta.env.DEV
  ? [
      sample("Paper title", ["question", "method", "result"], ["PDF"]),
      sample("School project", ["idea", "build", "demo"], ["Final year"]),
      sample("Game one", ["Unity", "mobile"], ["Unity", "C#"]),
      sample("Game two", ["Unity", "multiplayer"], ["Unity", "C#"]),
      sample("Game three", ["Unity", "AI opponent"], ["Unity", "C#"]),
    ]
  : [];

export const projects = [...real, ...samples];

export const planned = [
  { name: "Observability", text: "Metrics, logs, alerts and two service goals" },
  { name: "AWS with Terraform", text: "The salon app on ECS, created and destroyed on demand" },
  { name: "Multi-tenant Terraform", text: "One set of modules, one config file per customer" },
  { name: "Kubernetes and GitOps", text: "k3s and Argo CD, accepting only signed images" },
  { name: "Salon platform for studios", text: "A hosted version that a real salon could use" },
];
