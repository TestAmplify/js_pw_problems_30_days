/**********************************************************
Day 9 — DOM Manipulation (SOLUTIONS + EXPLANATIONS)
Include after the HTML in your page.
**********************************************************/

document.addEventListener("DOMContentLoaded", () => {
  // 1) Select elements
  const mainTitle = document.getElementById("main-title");
  const demoText = document.querySelector("#demo-text");
  console.log("\n1)", { mainTitle: !!mainTitle, demoText: !!demoText });

  // 2) Change text on click
  document.getElementById("change-text-btn").addEventListener("click", () => {
    demoText.textContent = "Updated!";
  });

  // 3) Add class on same click
  document.getElementById("change-text-btn").addEventListener("click", () => {
    demoText.classList.add("highlight");
  });

  // 4) Create + append
  document.getElementById("add-element-btn").addEventListener("click", () => {
    const p = document.createElement("p");
    p.textContent = "I was added dynamically!";
    document.getElementById("dynamic-content").appendChild(p);
  });

  // 5) Toggle visibility
  document.getElementById("toggle-visibility-btn").addEventListener("click", () => {
    document.getElementById("test-list").classList.toggle("hidden");
  });

  // 6) Attribute
  demoText.setAttribute("title", "hover me");

  // 7) Style
  mainTitle.style.color = "blue";

  // 8) innerHTML vs textContent
  demoText.textContent = "No HTML <b>bold</b>";
  // Then actually render bold:
  demoText.innerHTML = "Now with <b>bold</b>";

  // 9) Delegation
  document.getElementById("test-list").addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
      console.log("Clicked LI:", e.target.textContent);
    }
  });

  // 10) Remove last li
  const removeBtn = document.createElement("button");
  removeBtn.textContent = "Remove Last Item";
  document.querySelector(".container").appendChild(removeBtn);

  removeBtn.addEventListener("click", () => {
    const list = document.getElementById("test-list");
    if (list.lastElementChild) list.lastElementChild.remove();
  });
});