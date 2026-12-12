const steps = [...document.querySelectorAll<HTMLElement>("#pipeline [data-step]")];
const buttons = [...document.querySelectorAll<HTMLButtonElement>("[data-run]")];
const result = document.querySelector<HTMLElement>("#pipeline-result")!;
const wait = (ms: number) => new Promise((done) => setTimeout(done, ms));

function set(step: HTMLElement, state: string) {
  step.dataset.state = state.toLowerCase();
  step.querySelector("b")!.textContent = state;
}

async function run(failAt?: string) {
  buttons.forEach((b) => (b.disabled = true));
  steps.forEach((s) => set(s, "Waiting"));
  result.textContent = "Running";
  let failed = false;
  for (const step of steps) {
    if (failed) {
      set(step, "Skipped");
      continue;
    }
    set(step, "Running");
    await wait(450);
    failed = step.dataset.step === failAt;
    set(step, failed ? "Failed" : "Passed");
  }
  result.textContent = failed
    ? "Stopped: the scan found a serious problem, so the image was never pushed."
    : "Done: the image is published and signed.";
  buttons.forEach((b) => (b.disabled = false));
}

buttons.forEach((b) => b.addEventListener("click", () => run(b.dataset.run)));

export {};
