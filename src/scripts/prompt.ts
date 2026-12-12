const form = document.querySelector<HTMLFormElement>("#prompt")!;
const input = form.querySelector("input")!;
const output = document.querySelector<HTMLElement>("#prompt-output")!;
const links = [...document.querySelectorAll<HTMLAnchorElement>("#commands a")];
const names = links.map((a) => a.textContent!.trim());

form.hidden = false;
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const command = input.value.trim().toLowerCase() || "help";
  const link = links[names.indexOf(command)];
  if (link) {
    location.href = link.href;
    return;
  }
  const hint = `Try: ${names.join(", ")}`;
  output.textContent = command === "help" ? hint : `${command}: command not found. ${hint}`;
  input.select();
});

export {};
