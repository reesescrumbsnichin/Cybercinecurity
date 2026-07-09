// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    siteNav.classList.toggle("open");
  });

  siteNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => siteNav.classList.remove("open"));
  });
}

// Theme toggle
const themeToggle = document.getElementById("themeToggle");

if (themeToggle) {
  const savedTheme = localStorage.getItem("cybercinecurityTheme");
  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
  }

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
    const isLight = document.body.classList.contains("light-mode");
    localStorage.setItem("cybercinecurityTheme", isLight ? "light" : "dark");
  });
}

// Live greeting and clock
const liveGreeting = document.getElementById("liveGreeting");
const liveClock = document.getElementById("liveClock");

function updateGreetingAndClock() {
  const now = new Date();
  const hour = now.getHours();
  let greeting = "Good evening";

  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 18) {
    greeting = "Good afternoon";
  }

  const timeString = now.toLocaleString([], {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    second: "2-digit"
  });

  if (liveGreeting) {
    liveGreeting.textContent = `${greeting}, stay protected.`;
  }

  if (liveClock) {
    liveClock.textContent = `Current time: ${timeString}`;
  }
}

updateGreetingAndClock();
setInterval(updateGreetingAndClock, 1000);

// Show/hide extra info buttons
document.querySelectorAll(".reveal-btn, .more-toggle").forEach(button => {
  button.addEventListener("click", () => {
    const targetId = button.getAttribute("data-target");
    const target = document.getElementById(targetId);

    if (target) {
      target.classList.toggle("show");
      button.textContent = target.classList.contains("show") ? "Hide tip" : "Show tip";
      if (button.classList.contains("more-toggle")) {
        button.textContent = target.classList.contains("show") ? "Hide more" : "Read more";
      }
    }
  });
});

// Security tip generator
const tipButton = document.getElementById("newTipBtn");
const tipText = document.getElementById("tipText");

const securityTips = [
  "Never share your OTP, verification code, or password with anyone.",
  "Check the email address and link before you click anything.",
  "Use unique passwords for every important account.",
  "Turn on two-factor authentication for extra protection.",
  "Do not download files from unknown senders.",
  "If a message feels urgent, pause and verify it first.",
  "Update your apps and devices to reduce security risks.",
  "Use a password manager to create stronger passwords."
];

function showRandomTip() {
  if (!tipText) return;
  const randomIndex = Math.floor(Math.random() * securityTips.length);
  tipText.textContent = securityTips[randomIndex];
}

if (tipButton && tipText) {
  tipButton.addEventListener("click", showRandomTip);
}

// Mini quiz
const quizResult = document.getElementById("quizResult");
document.querySelectorAll(".quiz-option").forEach(button => {
  button.addEventListener("click", () => {
    if (!quizResult) return;
    const answer = button.dataset.answer;

    if (answer === "correct") {
      quizResult.textContent = "Correct. Always verify first before taking action.";
      quizResult.style.color = "#b9ffcb";
    } else {
      quizResult.textContent = "Not safe. Clicking immediately is exactly what scammers want.";
      quizResult.style.color = "#ffb4b4";
    }
  });
});

// Contact form validation
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const charCount = document.getElementById("charCount");
const messageField = document.getElementById("message");
const clearFormBtn = document.getElementById("clearFormBtn");
const copyNoteBtn = document.getElementById("copyNoteBtn");
const copyStatus = document.getElementById("copyStatus");

function updateCharacterCount() {
  if (!messageField || !charCount) return;
  charCount.textContent = messageField.value.length;
}

if (messageField) {
  messageField.addEventListener("input", updateCharacterCount);
  updateCharacterCount();
}

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const subject = document.getElementById("subject").value.trim();
    const message = document.getElementById("message").value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name === "") {
      formMessage.textContent = "Please enter your name.";
      formMessage.style.color = "#ffb4b4";
      return;
    }

    if (!emailPattern.test(email)) {
      formMessage.textContent = "Please enter a valid email address.";
      formMessage.style.color = "#ffb4b4";
      return;
    }

    if (subject === "") {
      formMessage.textContent = "Please choose a subject.";
      formMessage.style.color = "#ffb4b4";
      return;
    }

    if (message.length < 20) {
      formMessage.textContent = "Please write a message with at least 20 characters.";
      formMessage.style.color = "#ffb4b4";
      return;
    }

    formMessage.textContent = "Message sent successfully.";
    formMessage.style.color = "#b9ffcb";
    contactForm.reset();
    updateCharacterCount();
  });
}

if (clearFormBtn && contactForm) {
  clearFormBtn.addEventListener("click", () => {
    contactForm.reset();
    formMessage.textContent = "";
    updateCharacterCount();
  });
}

// Copy reminder button
if (copyNoteBtn && copyStatus) {
  copyNoteBtn.addEventListener("click", async () => {
    const text = "Always think before clicking suspicious links, downloads, or login requests.";
    try {
      await navigator.clipboard.writeText(text);
      copyStatus.textContent = "Reminder copied to clipboard.";
      copyStatus.style.color = "#b9ffcb";
    } catch {
      copyStatus.textContent = "Copy failed. You can still read the reminder on the page.";
      copyStatus.style.color = "#ffb4b4";
    }
  });
}