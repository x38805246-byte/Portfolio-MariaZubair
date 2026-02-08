const btn = document.getElementById("projectBtn");
const projects = document.getElementById("projects");

btn.addEventListener("click", () => {
  projects.classList.toggle("hidden");

  btn.textContent =
    projects.classList.contains("hidden")
      ? "My Projects"
      : "Hide Projects";
});
