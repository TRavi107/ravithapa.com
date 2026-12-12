import { planned, projects } from "../projects";
import { contacts, credentials, jobs, profile, site, stack } from "../site";

const shell = document.querySelector<HTMLElement>("#shell")!;
const screen = document.querySelector<HTMLElement>("#screen")!;
const form = document.querySelector<HTMLFormElement>("#shell-form")!;
const input = form.querySelector("input")!;

const files: Record<string, string> = {
  "profile.yml": profile.map(({ key, value }) => `${key}: ${value}`).join("\n"),
  "experience.md": jobs
    .map((j) => [`# ${j.company}`, `${j.role}, ${j.when}`, ...j.points.map((p) => `- ${p}`)])
    .map((lines) => lines.join("\n"))
    .join("\n\n"),
  "projects.md": projects.map((p) => `# ${p.title} (${p.status})\n${p.text}`).join("\n\n"),
  "planned.md": planned.map((p) => `- ${p.name}: ${p.text}`).join("\n"),
  "stack.txt": stack.map((s) => `${s.name}: ${s.tools.join(", ")}`).join("\n"),
  "credentials.txt": credentials.map((c) => `${c.name}, ${c.detail}`).join("\n"),
  "contact.txt": contacts.map((c) => `${c.name}: ${c.href}`).join("\n"),
};
const links = document.querySelectorAll<HTMLAnchorElement>(".bar nav a");
const pages = Object.fromEntries(
  [...links].map((a) => [a.textContent!.trim().toLowerCase(), a.pathname]),
);

const commands: Record<string, (arg: string) => string> = {
  help: () =>
    [
      "ls           list files",
      "cat <file>   read a file",
      "open <page>  go to a page",
      "whoami       who this site is about",
      "clear        empty the screen",
    ].join("\n"),
  ls: () => Object.keys(files).join("\n"),
  cat: (arg) => {
    if (!arg) return "usage: cat <file>";
    return Object.hasOwn(files, arg) ? files[arg] : `cat: ${arg}: no such file. Try: ls`;
  },
  open: (arg) => {
    if (!Object.hasOwn(pages, arg)) return `usage: open <${Object.keys(pages).join("|")}>`;
    location.href = pages[arg];
    return `opening ${arg}`;
  },
  whoami: () => `${site.name}, ${site.role}`,
  clear: () => {
    screen.replaceChildren();
    return "";
  },
};

const history: string[] = [];
let position = 0;

function print(text: string, className: string) {
  const line = document.createElement("pre");
  line.className = className;
  line.textContent = text;
  screen.append(line);
}

function run(text: string) {
  const [name = "", arg = ""] = text.trim().toLowerCase().split(/\s+/);
  if (!name) return;
  history.push(text.trim());
  position = history.length;
  print(`$ ${text.trim()}`, "typed");
  const output = Object.hasOwn(commands, name)
    ? commands[name](arg)
    : `${name}: command not found. Try: help`;
  if (name === "clear") return;
  print(output, "output");
  // long output: start at the command
  screen.scrollTop = (screen.lastElementChild!.previousElementSibling as HTMLElement).offsetTop;
}

function complete(text: string) {
  const [name, arg] = text.split(/\s+/);
  const options =
    arg === undefined ? commands : name === "cat" ? files : name === "open" ? pages : {};
  const matches = Object.keys(options).filter((o) => o.startsWith(arg ?? name));
  if (matches.length !== 1) return text;
  return arg === undefined ? matches[0] : `${name} ${matches[0]}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  run(input.value);
  input.value = "";
});

input.addEventListener("keydown", (event) => {
  if (event.key === "Tab" && !event.shiftKey && input.value) {
    const next = complete(input.value);
    // nothing to complete: Tab moves on as usual
    if (next === input.value) return;
    event.preventDefault();
    input.value = next;
  } else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
    event.preventDefault();
    const step = event.key === "ArrowUp" ? -1 : 1;
    position = Math.min(history.length, Math.max(0, position + step));
    input.value = history[position] ?? "";
  }
});

document.querySelectorAll<HTMLButtonElement>("[data-command]").forEach((button) => {
  button.addEventListener("click", () => run(button.dataset.command!));
});

shell.hidden = false;
