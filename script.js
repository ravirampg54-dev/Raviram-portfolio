// Typing effect
const words = ["AI-Native Developer", "Full Stack Engineer", "Problem Solver"];
let i = 0, j = 0, current = "", isDeleting = false;

function type() {
  current = words[i];

  document.querySelector(".typing").textContent =
    current.substring(0, j);

  if (!isDeleting) j++;
  else j--;

  if (j === current.length) {
    isDeleting = true;
    setTimeout(type, 1000);
    return;
  }

  if (j === 0 && isDeleting) {
    isDeleting = false;
    i = (i + 1) % words.length;
  }

  setTimeout(type, isDeleting ? 50 : 100);
}

type();

// Contact form
document.getElementById("form").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("msg").textContent = "Message Sent Successfully!";
});