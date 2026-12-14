const steps = [
  [
    "01   X64 → HOST CPU",
    "The processor already understands the program’s instructions. XCL loads the executable and connects the calls it makes to the rest of the system.",
  ],
  [
    "02   API → WINDOWS",
    "When the title asks for a console service, XCL supplies its own implementation. Input, audio and storage each need an interface the title recognizes.",
  ],
  [
    "03   RDNA 2 → DXIL",
    "The translator produces DXIL directly or uses HLSL and DXC as a fallback. Direct3D 12 can pass the result to the Windows graphics driver.",
  ],
];
const stages = document.querySelectorAll(".bus button");
stages.forEach(
  (stage, i) =>
    (stage.onclick = () => {
      stages.forEach((btn) => btn.setAttribute("aria-pressed", btn === stage));
      document.querySelector(".trace code").textContent = steps[i][0];
      document.querySelector(".trace p").textContent = steps[i][1];
    }),
);

const ramOptions = document.querySelectorAll(".ram button");
ramOptions.forEach((b, i) =>
  b.addEventListener("click", () => {
    ramOptions.forEach((btn) => btn.setAttribute("aria-pressed", b === btn));
    document.querySelectorAll(".tier").forEach((el, j) => (el.hidden = j !== i));
  }),
);
