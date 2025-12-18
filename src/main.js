import "./styles/main.css";
import { initAccordion } from "./accordion.js";
import { initCountdown } from "./countdown.js";
import { initScrollingText } from "./scrolling-text.js";
import { Train, Bot, Users, Trophy, Code, Sparkles } from "lucide";

document.addEventListener("DOMContentLoaded", () => {
  initAccordion();
  initCountdown();
  initScrollingText();
  initNavbar();
  initIcons();
});

function initNavbar() {
  const navLinks = document.querySelectorAll(".nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", function (e) {
      const href = this.getAttribute("href");
      if (href.startsWith("#")) {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          const offset = 80; // Navbar height
          const targetPosition = target.offsetTop - offset;
          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
        }
      }
    });
  });

  // Update active nav link on scroll
  const sections = document.querySelectorAll("section[id]");
  window.addEventListener("scroll", () => {
    const scrollY = window.pageYOffset;

    sections.forEach((section) => {
      const sectionHeight = section.offsetHeight;
      const sectionTop = section.offsetTop - 100;
      const sectionId = section.getAttribute("id");

      if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });

    // Navbar background on scroll
    const navbar = document.querySelector(".navbar");
    if (navbar) {
      if (scrollY > 50) {
        navbar.classList.add("scrolled");
      } else {
        navbar.classList.remove("scrolled");
      }
    }
  });
}

function initIcons() {
  const iconMap = {
    train: Train,
    bot: Bot,
    users: Users,
    trophy: Trophy,
    code: Code,
    sparkles: Sparkles,
  };

  const iconElements = document.querySelectorAll(".feature-icon[data-icon]");
  iconElements.forEach((element) => {
    const iconName = element.getAttribute("data-icon");
    const IconComponent = iconMap[iconName];
    if (IconComponent) {
      const iconElement = IconComponent({
        size: 40,
        color: "#daa985",
        strokeWidth: 2,
      });
      element.appendChild(iconElement);
    }
  });
}

const app = document.getElementById("app");
app.innerHTML = `
  <nav class="navbar">
    <div class="container">
      <div class="navbar-content">
        <a href="#hero" class="navbar-brand">BUILD ON RAILS</a>
        <ul class="navbar-nav">
          <li><a href="#about" class="nav-link">About</a></li>
          <li><a href="#features" class="nav-link">Features</a></li>
          <li><a href="#details" class="nav-link">Details</a></li>
          <li><a href="#contact" class="nav-link">Contact</a></li>
        </ul>
      </div>
    </div>
  </nav>

  <section id="hero" class="hero">
    <div class="container">
      <h1 class="hero-title">BUILD ON RAILS</h1>
      <p class="hero-tagline">Code the future of AI while racing through landscapes. An agentic AI hackathon on wheels.</p>
      <div id="countdown" class="countdown"></div>
      <div class="hero-cta">
        <a href="#apply" class="btn btn-primary">Apply Now</a>
        <a href="#about" class="btn btn-secondary">Learn More</a>
      </div>
    </div>
  </section>

  <div class="scrolling-text-section">
    <div class="scrolling-text-wrapper">
      <div class="scrolling-text">BUILD ON RAILS</div>
    </div>
  </div>

  <section id="about" class="about">
    <div class="container">
      <h2 class="section-title fade-in">About</h2>
      <div class="about-cards-wrapper">
        <div class="about-card about-card-left fade-in-up">
          <p class="about-text">
            BUILD ON RAILS is a unique hackathon that combines the innovation of agentic AI with the adventure of a railway journey. 
            Build powerful AI agents that solve real-world problems, all while traveling through stunning landscapes on a train.
          </p>
        </div>
        <div class="about-flow-line"></div>
        <div class="about-card about-card-right fade-in-up">
          <p class="about-text">
            This isn't just another hackathon—it's an experience where code meets motion, where collaboration happens in motion, 
            and where the next generation of AI agents are born on the rails.
          </p>
        </div>
      </div>
    </div>
  </section>

  <div class="scrolling-text-section">
    <div class="scrolling-text-wrapper">
      <div class="scrolling-text">BUILD ON RAILS</div>
    </div>
  </div>

  <section id="features" class="features">
    <div class="container">
      <h2 class="section-title fade-in">Why Participate</h2>
      <div class="features-grid">
        <div class="feature-card fade-in-up">
          <div class="feature-icon" data-icon="train"></div>
          <h3 class="feature-title">Unique Setting</h3>
          <p class="feature-text">Code while traveling through breathtaking landscapes. The journey itself becomes part of the experience.</p>
        </div>
        <div class="feature-card fade-in-up">
          <div class="feature-icon" data-icon="bot"></div>
          <h3 class="feature-title">Agentic AI Focus</h3>
          <p class="feature-text">Build autonomous AI systems that make decisions and solve real-world problems with minimal human intervention.</p>
        </div>
        <div class="feature-card fade-in-up">
          <div class="feature-icon" data-icon="users"></div>
          <h3 class="feature-title">Collaborative Environment</h3>
          <p class="feature-text">Work alongside top engineers, AI researchers, and innovators in an intimate, focused setting.</p>
        </div>
        <div class="feature-card fade-in-up">
          <div class="feature-icon" data-icon="trophy"></div>
          <h3 class="feature-title">Real Impact</h3>
          <p class="feature-text">Your solutions will address actual challenges in logistics, transportation, and intelligent systems.</p>
        </div>
        <div class="feature-card fade-in-up">
          <div class="feature-icon" data-icon="code"></div>
          <h3 class="feature-title">Hands-On Learning</h3>
          <p class="feature-text">Gain practical experience building AI agents in a real-world environment with expert mentorship and guidance.</p>
        </div>
        <div class="feature-card fade-in-up">
          <div class="feature-icon" data-icon="sparkles"></div>
          <h3 class="feature-title">Innovation Hub</h3>
          <p class="feature-text">Join a community of forward-thinking developers pushing the boundaries of what AI agents can achieve.</p>
        </div>
      </div>
    </div>
  </section>

  <div class="scrolling-text-section">
    <div class="scrolling-text-wrapper">
      <div class="scrolling-text">BUILD ON RAILS</div>
    </div>
  </div>

  <section id="details" class="accordion-section">
    <div class="container">
      <h2 class="section-title fade-in">Details</h2>
      <div class="accordion">
        <div class="accordion-item">
          <button class="accordion-header" aria-expanded="false">
            <span>What is Agentic AI?</span>
            <span class="accordion-icon">+</span>
          </button>
          <div class="accordion-content">
            <p>Agentic AI refers to artificial intelligence systems that can autonomously make decisions, take actions, and work toward goals with minimal human intervention. These agents can reason, plan, execute tasks, and adapt to changing conditions—perfect for solving complex real-world challenges.</p>
          </div>
        </div>

        <div class="accordion-item">
          <button class="accordion-header" aria-expanded="false">
            <span>Who can participate?</span>
            <span class="accordion-icon">+</span>
          </button>
          <div class="accordion-content">
            <p>We welcome developers, AI engineers, designers, and innovators of all skill levels. Whether you're building your first AI agent or have years of experience, if you're passionate about solving problems with intelligent systems, this hackathon is for you.</p>
          </div>
        </div>

        <div class="accordion-item">
          <button class="accordion-header" aria-expanded="false">
            <span>What will participants build?</span>
            <span class="accordion-icon">+</span>
          </button>
          <div class="accordion-content">
            <p>Teams will develop agentic AI systems that tackle real-world challenges. From logistics optimization and route planning to environmental monitoring and passenger services—the possibilities are endless. Your agents should demonstrate autonomy, intelligence, and practical value.</p>
          </div>
        </div>

        <div class="accordion-item">
          <button class="accordion-header" aria-expanded="false">
            <span>Event format & journey details</span>
            <span class="accordion-icon">+</span>
          </button>
          <div class="accordion-content">
            <p>The hackathon takes place entirely on a moving train, creating a unique collaborative environment. Teams will work during designated coding hours, participate in workshops, receive mentorship, and present their solutions at journey's end. The route covers scenic landscapes, providing inspiration between coding sessions.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <footer id="contact" class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-brand">
          <h3 class="footer-title">BUILD ON RAILS</h3>
          <p class="footer-tagline">Agentic AI Hackathon on Wheels</p>
          <p class="footer-description">Join us on a unique journey where innovation meets motion. Build the future of AI agents while traveling through stunning landscapes.</p>
        </div>
        <div class="footer-links">
          <div class="footer-column">
            <h4 class="footer-heading">Event</h4>
            <ul class="footer-list">
              <li><a href="#about">About</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#details">Details</a></li>
              <li><a href="#apply">Apply Now</a></li>
              <li><a href="#schedule">Schedule</a></li>
            </ul>
          </div>
          <div class="footer-column">
            <h4 class="footer-heading">Resources</h4>
            <ul class="footer-list">
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#guidelines">Guidelines</a></li>
              <li><a href="#prizes">Prizes</a></li>
              <li><a href="#sponsors">Sponsors</a></li>
              <li><a href="#mentors">Mentors</a></li>
            </ul>
          </div>
          <div class="footer-column">
            <h4 class="footer-heading">Connect</h4>
            <ul class="footer-list">
              <li><a href="#" target="_blank">Twitter</a></li>
              <li><a href="#" target="_blank">Discord</a></li>
              <li><a href="#" target="_blank">GitHub</a></li>
              <li><a href="mailto:info@buildonrails.com">Email</a></li>
              <li><a href="#newsletter">Newsletter</a></li>
            </ul>
          </div>
          <div class="footer-column">
            <h4 class="footer-heading">Legal</h4>
            <ul class="footer-list">
              <li><a href="#privacy">Privacy Policy</a></li>
              <li><a href="#terms">Terms of Service</a></li>
              <li><a href="#code">Code of Conduct</a></li>
              <li><a href="#cookies">Cookie Policy</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2024 BUILD ON RAILS. All rights reserved.</p>
      </div>
    </div>
  </footer>
`;
