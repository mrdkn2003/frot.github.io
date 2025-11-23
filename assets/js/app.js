const state = {
  orbs: document.querySelectorAll(".floating-orbs .orb"),
  parallaxLayers: document.querySelectorAll("[data-parallax] .layer"),
  revealItems: document.querySelectorAll(".reveal"),
  typingElements: document.querySelectorAll(".typing"),
  scrollBar: document.querySelector(".scroll-progress-bar"),
};

const canvas = document.getElementById("particleCanvas");
const ctx = canvas.getContext("2d");
let particles = [];
let animationFrame;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initParticles();
}

function initParticles() {
  particles = Array.from({ length: 120 }).map(() => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    radius: Math.random() * 1.8 + 0.2,
    speedX: (Math.random() - 0.5) * 0.3,
    speedY: (Math.random() - 0.5) * 0.3,
    alpha: Math.random() * 0.6 + 0.2,
  }));
}

function drawParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p) => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(94, 241, 245, ${p.alpha})`;
    ctx.fill();

    p.x += p.speedX;
    p.y += p.speedY;

    if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
    if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
  });

  animationFrame = requestAnimationFrame(drawParticles);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || "0s";
        entry.target.style.setProperty("transition-delay", delay);
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

state.revealItems.forEach((item) => observer.observe(item));

function handleScrollParallax() {
  const scrollY = window.scrollY;
  state.orbs.forEach((orb) => {
    const depth = parseFloat(orb.dataset.speed || 0.1);
    orb.style.transform = `translate3d(0, ${scrollY * depth}px, 0)`;
  });

  state.parallaxLayers.forEach((layer) => {
    const speed = parseFloat(layer.dataset.speed || 0.05);
    layer.style.transform = `translate3d(0, ${scrollY * speed}px, 0)`;
  });
  if (state.scrollBar) {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
    state.scrollBar.style.width = `${progress}%`;
  }
}

window.addEventListener("scroll", () => {
  handleScrollParallax();
});

function typeEffect(element) {
  const text = element.dataset.text || "";
  let index = 0;

  function type() {
    if (index <= text.length) {
      element.textContent = text.slice(0, index);
      index += 1;
      setTimeout(type, 110);
    } else {
      setTimeout(() => {
        index = 0;
        type();
      }, 3200);
    }
  }

  type();
}

state.typingElements.forEach(typeEffect);

document.getElementById("year").textContent = new Date().getFullYear();

resizeCanvas();
drawParticles();
window.addEventListener("resize", resizeCanvas);

// Fallbacks for older browsers without IntersectionObserver
if (!("IntersectionObserver" in window)) {
  state.revealItems.forEach((item) => item.classList.add("visible"));
}

window.addEventListener("beforeunload", () => {
  cancelAnimationFrame(animationFrame);
});
