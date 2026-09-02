// Navbar interactions: desktop dropdowns, mobile accordion, outside click, and Escape.
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const desktopTriggers = [...document.querySelectorAll(".desktop-nav .nav-trigger")];
  const desktopMenus = [...document.querySelectorAll(".desktop-nav [id$='-menu']")];
  const menuToggle = document.querySelector(".menu-toggle");
  const mobilePanel = document.querySelector("#mobile-panel");
  const logoSlideshow = document.querySelector(".logo-slideshow");
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const revealElements = [...document.querySelectorAll("[data-reveal]")];
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-revealed"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -110px" });
    revealElements.forEach((element) => revealObserver.observe(element));
  }

  const setHidden = (element, hidden) => {
    element.hidden = hidden;
    element.classList.toggle("is-open", !hidden);
  };

  const closeDesktopMenus = () => {
    desktopTriggers.forEach((trigger) => trigger.setAttribute("aria-expanded", "false"));
    desktopMenus.forEach((menu) => setHidden(menu, true));
  };

  const toggleDesktopMenu = (trigger) => {
    const menu = document.getElementById(trigger.getAttribute("aria-controls"));
    const shouldOpen = trigger.getAttribute("aria-expanded") !== "true";
    closeDesktopMenus();
    if (shouldOpen) {
      trigger.setAttribute("aria-expanded", "true");
      setHidden(menu, false);
    }
  };

  desktopTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => toggleDesktopMenu(trigger));
    trigger.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown") {
        event.preventDefault();
        if (trigger.getAttribute("aria-expanded") !== "true") toggleDesktopMenu(trigger);
        document.getElementById(trigger.getAttribute("aria-controls")).querySelector("a")?.focus();
      }
    });
  });

  const closeMobileMenu = () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    setHidden(mobilePanel, true);
  };

  menuToggle.addEventListener("click", () => {
    const shouldOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    closeMobileMenu();
    if (shouldOpen) {
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Close navigation");
      setHidden(mobilePanel, false);
    }
  });

  document.querySelectorAll(".mobile-accordion").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const submenu = document.getElementById(trigger.getAttribute("aria-controls"));
      const shouldOpen = trigger.getAttribute("aria-expanded") !== "true";
      trigger.setAttribute("aria-expanded", String(shouldOpen));
      setHidden(submenu, !shouldOpen);
    });

    document.querySelectorAll(".mobile-panel a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });
  });

  document.addEventListener("click", (event) => {
    if (!header.contains(event.target)) {
      closeDesktopMenus();
      closeMobileMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeDesktopMenus();
      closeMobileMenu();
      document.querySelector(".nav-trigger[aria-expanded='true']")?.focus();
    }
  });

  if (logoSlideshow) {
    const logos = [
      ["oasis-tech-solutions-llc-client-electeroman-logo-250-x-250-2.png", "Electroman"],
      ["oasis-tech-solutions-llc-client-almadina-logistics-logo-250-x-250-3.png", "Al Madina Logistics"],
      ["oasis-tech-solutions-llc-client-borets-logo-250-x-250-2.png", "Borets Seven Seas"],
      ["oasis-tech-solutions-llc-client-green-fields-logistic-services-logo-250-x-250-1.png", "Greenfield Logistics Services"],
      ["oasis-tech-solutions-llc-client-ibd-group-logo-250-x-250-1.png", "IBD Group"],
      ["oasis-tech-solutions-llc-client-vec-resources-and-enery-logo-250-x-250-1.png", "VEC Resources and Energy"],
      ["oasis-tech-solutions-llc-client-al-fajar-al-alamia-company-logo-250-x-250-1.png", "Al Fajar Al Alamia Co."],
      ["oasis-tech-solutions-llc-client-barka-desalination-company-logo-250-x-250-2.png", "Barka Desalination Company"],
      ["oasis-tech-solutions-llc-client-home-r-us-logo-250-x-250-1.png", "Home R Us"],
      ["oasis-tech-solutions-llc-client-the-address-logo-250-x-250-1.png", "The Address Architectures"],
      ["oasis-tech-solutions-llc-client-tamkeen-oil-and-gas-logo-250-x-250-2.png", "Tamkeen Oil & Gas"],
      ["oasis-tech-solutions-llc-client-nakheel-oman-development-company-logo-250-x-250-1.png", "Nakheel Oman"],
      ["oasis-tech-solutions-llc-client-hotel-atana-al-ashkhara-atana-stay-logo-250-x-250-1.png", "Hotel Atana Al Ashkhara"],
      ["oasis-tech-solutions-llc-client-national-pharmacy-logo-250-x-250-1.png", "National Pharmacy"],
      ["oasis-tech-solutions-llc-client-oliban-logo-250-x-250-1.png", "Oliban"],
      ["oasis-tech-solutions-llc-client-elecnor-logo-250-x-250-1-1.png", "Elecnor"],
      ["oasis-tech-solutions-llc-client-omran-logo-250-x-250-3.png", "Omran"],
      ["oasis-tech-solutions-llc-client-omifco-logo-250-x-250-1.png", "OMIFCO"],
      ["oasis-tech-solutions-llc-client-royal-guard-oman-logo-250-x-250-1.png", "Royal Guard of Oman"],
      ["oasis-tech-solutions-llc-client-al-fardan-logo-250-x-250-1.png", "Premium Motors Al Fardan"],
      ["oasis-tech-solutions-llc-client-mgps-logo-250-x-250-1.png", "Modern Generation School"],
      ["oasis-tech-solutions-llc-client-adhi-logo-250-x-250-1.png", "Aadhi Oman"],
      ["oasis-tech-solutions-llc-client-brf-logo-250-x-250-1-1.png", "BRF"],
      ["oasis-tech-solutions-llc-client-bima-logo-250-x-250-2.png", "Bima"],
      ["oasis-tech-solutions-llc-client-al-madina-real-estate-company-logo-250-x-250-1.png", "Al Madina Real Estate"],
      ["oasis-tech-solutions-llc-client-national-bank-of-oman-nbo-logo-250-x-250-1.png", "National Bank of Oman"],
      ["oasis-tech-solutions-llc-client-gulfar-logo-250-x-250-1.png", "Galfar Engineering"],
      ["oasis-tech-solutions-llc-client-fos-energy-logo-250-x-250-1.png", "FOS Energy"]
    ];
    const markGrid = logoSlideshow.querySelector(".client-mark-grid");
    const counter = logoSlideshow.querySelector(".slide-counter");
    let current = 0;
    const showLogo = (index) => {
      current = (index + logos.length) % logos.length;
      markGrid.innerHTML = "";
      const slideStart = current * 8;
      logos.slice(slideStart, slideStart + 8).forEach(([source, name]) => {
        const mark = document.createElement("div");
        mark.className = "client-mark";
        const image = document.createElement("img");
        image.setAttribute("src", `assets/clients/${source}`);
        image.setAttribute("alt", name);
        mark.appendChild(image);
        markGrid.appendChild(mark);
      });
      counter.textContent = `${String(current + 1).padStart(2, "0")} / ${Math.ceil(logos.length / 7).toString().padStart(2, "0")}`;
    };
    showLogo(0);
    const slideCount = Math.ceil(logos.length / 8);
    const showSlide = (index) => {
      current = (index + slideCount) % slideCount;
      showLogo(current);
    };
    logoSlideshow.querySelector(".slide-button--previous").addEventListener("click", () => showSlide(current - 1));
    logoSlideshow.querySelector(".slide-button--next").addEventListener("click", () => showSlide(current + 1));
    setInterval(() => showSlide(current + 1), 3000);
  }
});
