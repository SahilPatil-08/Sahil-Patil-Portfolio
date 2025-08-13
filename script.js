// 🔹 Console message (Debugging)
console.log("Welcome to Sahil's Futuristic Portfolio!");
// Explanation: Developer tools mein message show hota hai — debugging ke liye helpful

// 🔹 Dark Mode Toggle
const toggleButton = document.createElement("button");
toggleButton.textContent = "Toggle Dark Mode";
toggleButton.style.position = "fixed";
toggleButton.style.top = "20px";
toggleButton.style.right = "20px";
toggleButton.style.padding = "10px";
toggleButton.style.zIndex = "1000";
document.body.appendChild(toggleButton);
// Explanation: Button create karte hain JS se, position fix karte hain top-right pe

toggleButton.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
// Explanation: Button click pe body ka class toggle hota hai — CSS se dark mode apply hota hai

// 🔹 Form Validation
const form = document.querySelector("form"); // Form ko select karte hain

form.addEventListener("submit", function (e) {
  e.preventDefault(); // Default form submit behavior ko rok dete hain

  // 🔸 Input values ko lete hain
  const name = form.querySelector("input[type='text']").value.trim();
  const email = form.querySelector("input[type='email']").value.trim();
  const message = form.querySelector("textarea").value.trim();

  // 🔸 Validation check
  if (!name || !email || !message) {
    alert("Please fill out all fields.");
    return;
  }

  // 🔸 Email format check (basic)
  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email address.");
    return;
  }

  // 🔸 Success message
  alert("Message sent successfully!");
  form.reset(); // Form clear kar dete hain
});

// 🔹 Scroll Animation
const fadeElements = document.querySelectorAll(".fade-in");

function checkFadeIn() {
  fadeElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add("visible");
    }
  });
}

// 🔸 Run on scroll and page load
window.addEventListener("scroll", checkFadeIn);
window.addEventListener("load", checkFadeIn);

// 🔹 Typewriter Effect
const typewriterText = "Full Stack Developer | Salesforce Enthusiast | Lifelong Learner";
const typewriterElement = document.getElementById("typewriter");

let index = 0;

function typeWriter() {
  if (index < typewriterText.length) {
    typewriterElement.textContent += typewriterText.charAt(index);
    index++;
    setTimeout(typeWriter, 100); // Speed of typing
  }
}

window.addEventListener("load", typeWriter);

// 🔹 Responsive Navbar Toggle
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
