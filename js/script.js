// Path to the portfolio JSON file and theme storage key
const DATA_PATH = "data/portfolio.json";
const THEME_STORAGE_KEY = "portfolio-theme";

// Store loaded projects and the selected category filter
let allProjects = [];
let activeFilter = "All";

// Get references to page elements
const elements = {
  navBrand: document.getElementById("nav-brand"),
  primaryNav: document.getElementById("primary-nav"),
  navLinks: document.querySelectorAll("#primary-nav .nav-link"),
  themeToggle: document.getElementById("theme-toggle"),
  menuToggle: document.getElementById("menu-toggle"),
  loadingState: document.getElementById("loading-state"),
  errorState: document.getElementById("error-state"),
  errorMessage: document.getElementById("error-message"),
  retryBtn: document.getElementById("retry-btn"),
  backToTop: document.getElementById("back-to-top"),
  heroContainer: document.getElementById("hero-container"),
  aboutContainer: document.getElementById("about-container"),
  skillsContainer: document.getElementById("skills-container"),
  projectFilters: document.getElementById("project-filters"),
  projectCount: document.getElementById("project-count"),
  projectsContainer: document.getElementById("projects-container"),
  educationContainer: document.getElementById("education-container"),
  contactContainer: document.getElementById("contact-container"),
  footerText: document.getElementById("footer-text"),
  contentSections: document.querySelectorAll("#home, #about, #skills, #projects, #education, #contact")
};

// Helper function to create an HTML element with class and text
function createEl(tag, className, text) {
  const el = document.createElement(tag);
  if (className) {
    el.className = className;
  }
  if (text !== undefined && text !== null) {
    el.textContent = text;
  }
  return el;
}

// Show loading message while data is being fetched
function setLoadingView() {
  elements.loadingState.hidden = false;
  elements.errorState.hidden = true;
  elements.contentSections.forEach((section) => {
    section.hidden = true;
  });
}

// Show portfolio sections after data is rendered
function setContentView() {
  elements.loadingState.hidden = true;
  elements.errorState.hidden = true;
  elements.contentSections.forEach((section) => {
    section.hidden = false;
  });
}

// Show error message when loading fails
function setErrorView(message) {
  elements.loadingState.hidden = true;
  elements.errorState.hidden = false;
  elements.errorMessage.textContent = message;
  elements.contentSections.forEach((section) => {
    section.hidden = true;
  });
}

// Build the hero section from personalInfo data
function renderHero(personalInfo) {
  elements.heroContainer.replaceChildren();

  document.title = `${personalInfo.fullName} | Portfolio`;
  elements.navBrand.textContent = personalInfo.fullName;

  const textWrap = createEl("div", "hero-content");
  const eyebrow = createEl("p", "hero-eyebrow", personalInfo.title);
  const heading = createEl("h1", "hero-name", personalInfo.fullName);
  heading.id = "hero-name";
  const tagline = createEl("p", "hero-tagline", personalInfo.tagline);

  const actions = createEl("div", "hero-actions");
  const ctaLink = createEl("a", "btn btn-primary", personalInfo.ctaText || "View Projects");
  ctaLink.href = personalInfo.ctaLink || "#projects";

  const contactLink = createEl("a", "btn btn-secondary", "Contact Me");
  contactLink.href = "#contact";

  actions.append(ctaLink, contactLink);
  textWrap.append(eyebrow, heading, tagline, actions);

  const figure = createEl("figure", "hero-media");
  const img = createEl("img", "hero-avatar");
  img.src = personalInfo.profileImage;
  img.alt = personalInfo.profileAlt || `Profile photo of ${personalInfo.fullName}`;
  img.width = 300;
  img.height = 300;
  figure.append(img);

  elements.heroContainer.append(textWrap, figure);
}

// Build the about section cards from JSON
function renderAbout(about) {
  elements.aboutContainer.replaceChildren();

  const cards = [
    { heading: "Introduction", body: about.introduction },
    { heading: "Background", body: about.background },
    { heading: "Goals", body: about.goals }
  ];

  cards.forEach((item) => {
    const article = createEl("article", "card");
    article.append(createEl("h3", "", item.heading), createEl("p", "", item.body));
    elements.aboutContainer.append(article);
  });

  const interestsCard = createEl("article", "card");
  interestsCard.append(createEl("h3", "", "Interests"));

  if (Array.isArray(about.interests)) {
    const list = createEl("ul", "interest-list");
    about.interests.forEach((interest) => {
      list.append(createEl("li", "pill", interest));
    });
    interestsCard.append(list);
  } else {
    interestsCard.append(createEl("p", "", about.interests));
  }

  elements.aboutContainer.append(interestsCard);
}

// Build the skill category cards and items
function renderSkills(skills) {
  elements.skillsContainer.replaceChildren();

  skills.forEach((group) => {
    const article = createEl("article", "card");
    const heading = createEl("h3", "", group.category);
    const list = createEl("ul", "skill-list");

    (group.items || []).forEach((skill) => {
      list.append(createEl("li", "", skill));
    });

    article.append(heading, list);
    elements.skillsContainer.append(article);
  });
}

// Build the project cards matching the active filter
function renderProjects(projects) {
  elements.projectsContainer.replaceChildren();

  const visibleProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  elements.projectCount.textContent = `Showing ${visibleProjects.length} of ${projects.length} projects`;

  visibleProjects.forEach((project) => {
    const article = createEl("article", "card project-card");

    const img = createEl("img", "project-image");
    img.src = project.image;
    img.alt = project.alt || `Preview of ${project.title}`;
    img.width = 800;
    img.height = 450;
    img.loading = "lazy";

    const body = createEl("div", "project-body");
    const title = createEl("h3", "", project.title);
    const description = createEl("p", "project-description", project.description);

    const techList = createEl("ul", "tech-list");
    (project.technologies || []).forEach((tech) => {
      techList.append(createEl("li", "pill", tech));
    });

    body.append(title, description, techList);

    if (project.link && project.link.trim()) {
      const link = createEl("a", "project-link", "View Project");
      link.href = project.link;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.setAttribute("aria-label", `View ${project.title} project (opens in a new tab)`);
      body.append(link);
    }

    article.append(img, body);
    elements.projectsContainer.append(article);
  });
}

// Feature 1 dynamic project category filter
function renderProjectFilters(projects) {
  elements.projectFilters.replaceChildren();

  const categorySet = new Set();
  projects.forEach((project) => {
    if (project.category) {
      categorySet.add(project.category);
    }
  });

  const filters = ["All", ...Array.from(categorySet)];

  filters.forEach((label) => {
    const btn = createEl("button", "filter-btn", label);
    btn.type = "button";
    const isActive = label === activeFilter;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));

    btn.addEventListener("click", () => {
      activeFilter = label;
      renderProjectFilters(allProjects);
      renderProjects(allProjects);
    });

    elements.projectFilters.append(btn);
  });
}

// Build the education cards with optional school logos
function renderEducation(educationList) {
  elements.educationContainer.replaceChildren();

  educationList.forEach((record) => {
    const article = createEl("article", "card");
    const header = createEl("div", "education-header");

    if (record.logo) {
      const logo = createEl("img", "education-logo");
      logo.src = record.logo;
      logo.alt = record.logoAlt || `${record.institution} logo`;
      logo.loading = "lazy";
      header.append(logo);
    }

    const meta = createEl("div", "education-meta");
    const dates = createEl("p", "education-dates", record.dates || record.year || "");
    const program = createEl("h3", "", record.program);
    const institution = createEl("p", "education-institution", record.institution);
    meta.append(dates, program, institution);

    header.append(meta);
    const description = createEl("p", "", record.description);

    article.append(header, description);
    elements.educationContainer.append(article);
  });
}

// Build the contact email and social profile links
function renderContact(personalInfo, socialLinks) {
  elements.contactContainer.replaceChildren();

  const emailCard = createEl("article", "card");
  emailCard.append(
    createEl("h3", "", "Direct Email"),
    createEl("p", "", "Feel free to reach out for collaborations, coursework inquiries, or feedback.")
  );

  const emailLink = createEl("a", "contact-email", personalInfo.email);
  emailLink.href = `mailto:${personalInfo.email}`;
  emailCard.append(emailLink);

  if (personalInfo.location) {
    emailCard.append(createEl("p", "contact-location", personalInfo.location));
  }

  const socialCard = createEl("article", "card");
  socialCard.append(createEl("h3", "", "Online Profiles"));

  const socialList = createEl("ul", "social-list");
  socialLinks.forEach((item) => {
    const listItem = createEl("li");
    const anchor = createEl("a", "social-link");
    anchor.href = item.url;
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";

    anchor.append(createEl("span", "", item.platform));
    if (item.handle) {
      anchor.append(createEl("span", "social-handle", item.handle));
    }

    listItem.append(anchor);
    socialList.append(listItem);
  });

  socialCard.append(socialList);
  elements.contactContainer.append(emailCard, socialCard);
}

// Build the footer copyright statement
function renderFooter(personalInfo) {
  const year = new Date().getFullYear();
  const identity = personalInfo.footer?.siteIdentity || personalInfo.fullName;
  const copyright = personalInfo.footer?.copyright || "All rights reserved.";
  elements.footerText.textContent = `\u00A9 ${year} ${identity}. ${copyright}`;
}

// Fetch parse and render all portfolio data from JSON
async function loadPortfolioData() {
  setLoadingView();

  try {
    const response = await fetch(DATA_PATH);
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status} (${response.statusText || "Not Found"}).`);
    }

    const data = await response.json();

    if (
      !data ||
      !data.personalInfo ||
      !Array.isArray(data.skills) ||
      !Array.isArray(data.projects) ||
      !Array.isArray(data.education) ||
      !Array.isArray(data.socialLinks)
    ) {
      throw new Error("Portfolio JSON is missing one or more required sections.");
    }

    allProjects = data.projects;
    activeFilter = "All";

    renderHero(data.personalInfo);
    renderAbout(data.personalInfo.about || {});
    renderSkills(data.skills);
    renderProjectFilters(allProjects);
    renderProjects(allProjects);
    renderEducation(data.education);
    renderContact(data.personalInfo, data.socialLinks);
    renderFooter(data.personalInfo);

    setContentView();
  } catch (error) {
    const detail = error instanceof Error ? error.message : "Unknown error occurred.";
    setErrorView(
      `Could not load ${DATA_PATH}. ${detail} Make sure the site is opened via a local server or GitHub Pages.`
    );
  }
}

// Feature 2 mobile navigation menu toggle
function initMobileMenu() {
  const setMenuOpen = (isOpen) => {
    elements.primaryNav.classList.toggle("is-open", isOpen);
    elements.menuToggle.setAttribute("aria-expanded", String(isOpen));
    elements.menuToggle.textContent = isOpen ? "Close" : "Menu";
  };

  elements.menuToggle.addEventListener("click", () => {
    const currentlyOpen = elements.menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!currentlyOpen);
  });

  elements.primaryNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && elements.primaryNav.classList.contains("is-open")) {
      setMenuOpen(false);
      elements.menuToggle.focus();
    }
  });
}

// Feature 3 active navigation link highlight on scroll
function initActiveNavigation() {
  const updateActiveLink = () => {
    const scrollMarker = window.scrollY + 140;
    let currentId = "home";

    elements.contentSections.forEach((section) => {
      if (!section.hidden && section.offsetTop <= scrollMarker) {
        currentId = section.id;
      }
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
      currentId = "contact";
    }

    elements.navLinks.forEach((link) => {
      const isActive = link.getAttribute("href") === `#${currentId}`;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  window.addEventListener("scroll", updateActiveLink, { passive: true });
  window.addEventListener("hashchange", updateActiveLink);
  updateActiveLink();
}

// Feature 4 back to top button
function initBackToTop() {
  const toggleVisibility = () => {
    elements.backToTop.hidden = window.scrollY < 300;
  };

  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();

  elements.backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Feature 5 dark and light theme toggle with localStorage persistence
function initThemeToggle() {
  if (!elements.themeToggle) {
    return;
  }

  const getSavedTheme = () => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark") {
        return saved;
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
    return "dark";
  };

  const applyTheme = (theme) => {
    const isLight = theme === "light";
    document.documentElement.dataset.theme = theme;
    const label = isLight ? "Switch to dark mode" : "Switch to light mode";
    elements.themeToggle.setAttribute("aria-label", label);
    elements.themeToggle.setAttribute("title", label);
    elements.themeToggle.setAttribute("aria-pressed", String(isLight));
  };

  let currentTheme = getSavedTheme();
  applyTheme(currentTheme);

  elements.themeToggle.addEventListener("click", () => {
    currentTheme = currentTheme === "light" ? "dark" : "light";
    applyTheme(currentTheme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, currentTheme);
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  });
}

// Retry loading data when retry button is clicked
elements.retryBtn.addEventListener("click", loadPortfolioData);

// Start interactive features and load portfolio data
initThemeToggle();
initMobileMenu();
initActiveNavigation();
initBackToTop();
loadPortfolioData();
