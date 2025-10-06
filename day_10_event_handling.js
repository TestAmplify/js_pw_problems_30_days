/**********************************************************
Day 10 — Event Handling (SOLUTIONS + EXPLANATIONS)
**********************************************************/

document.addEventListener("DOMContentLoaded", () => {
  console.log("Ready");

  const clickBox = document.getElementById("click-box");
  const hoverBox = document.getElementById("hover-box");
  const simulateBtn = document.getElementById("simulate-btn");
  const resetBtn = document.getElementById("reset-btn");
  let clicks = 0;

  // 2) Click adds class
  clickBox.addEventListener("click", () => {
    clicks++;
    clickBox.classList.add("clicked"); // 2)
    clickBox.textContent = `Clicked ${clicks} times`; // 3)
  });

  // 4) Hover enter/leave
  hoverBox.addEventListener("mouseenter", () => {
    hoverBox.textContent = "Mouse is over me!";
  });
  hoverBox.addEventListener("mouseleave", () => {
    hoverBox.textContent = "Hover over me! (Practice requirement)";
  });

  // 5) Keyboard
  document.addEventListener("keydown", (e) => {
    if (e.key === "Enter") console.log("Enter pressed");
  });

  // 6) Simple form
  const form = document.createElement("form");
  form.innerHTML = `
    <input type="text" id="demo-input" placeholder="Type something"/>
    <button type="submit">Submit</button>
  `;
  document.querySelector(".container").appendChild(form);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    console.log("Submitted:", document.getElementById("demo-input").value);
  });

  // 7) Delegation on container
  document.querySelector(".container").addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      console.log("Button clicked:", e.target.textContent);
    }
  });

  // 8) Programmatic click
  simulateBtn.addEventListener("click", () => {
    setTimeout(() => clickBox.click(), 500);
  });

  // 9) Mousemove pseudo-throttle
  hoverBox.addEventListener("mousemove", (e) => {
    const rect = hoverBox.getBoundingClientRect();
    const x = Math.round(e.clientX - rect.left);
    const y = Math.round(e.clientY - rect.top);
    hoverBox.title = `(${x}, ${y})`;
  });

  // 10) Reset
  resetBtn.addEventListener("click", () => {
    clicks = 0;
    clickBox.classList.remove("clicked");
    clickBox.textContent = "Click me! (Practice requirement)";
    hoverBox.textContent = "Hover over me! (Practice requirement)";
  });
});