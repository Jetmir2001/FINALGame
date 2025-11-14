 // Load saved jobs from localStorage
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("saved-jobs-container");
  let savedJobs = JSON.parse(localStorage.getItem("savedJobs")) || [];

  if (savedJobs.length === 0) {
    container.innerHTML = "<p>No saved jobs yet.</p>";
    return;
  }

  savedJobs.forEach((job, index) => {
    const card = document.createElement("div");
    card.classList.add("job-card");

    card.innerHTML = `
      <img src="${job.logo}" alt="${job.title}">
      <h3>${job.title}</h3>
      <p>${job.company}</p>
      <button class="remove-btn" data-index="${index}">Remove</button>
    `;

    container.appendChild(card);
  });

  // Remove job from favorites
  document.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const index = e.target.getAttribute("data-index");
      savedJobs.splice(index, 1);
      localStorage.setItem("savedJobs", JSON.stringify(savedJobs));
      window.location.reload(); // Refresh list
    });
  });
});
