// Navbar interactions: desktop dropdowns, mobile accordion, outside click, and Escape.
document.addEventListener("DOMContentLoaded", () => {
  const header = document.querySelector(".site-header");
  const desktopTriggers = [...document.querySelectorAll(".desktop-nav .nav-trigger")];
  const desktopMenus = [...document.querySelectorAll(".desktop-nav [id$='-menu']")];
  const menuToggle = document.querySelector(".menu-toggle");
  const mobilePanel = document.querySelector("#mobile-panel");
  const logoSlideshow = document.querySelector(".logo-slideshow");
  const clientMarquee = document.querySelector(".erp-logo-track");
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

  if (clientMarquee) {
    [false, true].forEach((isDuplicate) => {
      const logoSet = document.createElement("div");
      logoSet.className = `erp-logo-set${isDuplicate ? " erp-logo-set--duplicate" : ""}`;
      if (isDuplicate) logoSet.setAttribute("aria-hidden", "true");
      logos.forEach(([source, name]) => {
        const image = document.createElement("img");
        image.src = `assets/clients/${source}`;
        image.alt = isDuplicate ? "" : name;
        image.loading = "lazy";
        image.decoding = "async";
        logoSet.appendChild(image);
      });
      clientMarquee.appendChild(logoSet);
    });
  }

  const moduleExplorer = document.querySelector(".erp-module-browser");
  if (moduleExplorer) {
    const moduleDetails = {
      accounting: {
        title: "Accounting",
        badge: "Core module",
        description: "Manage your books, cash flow, invoices and reporting with a clear view of business performance.",
        capabilities: ["Sales invoices", "Purchase invoices", "Journal entries", "Financial reporting"],
        related: ["Sales & CRM", "Purchase", "Asset Management"]
      },
      "asset-management": {
        title: "Asset Management",
        badge: "Finance",
        description: "Keep a reliable record of business assets, their value, maintenance and lifecycle.",
        capabilities: ["Asset register", "Depreciation schedules", "Maintenance tracking", "Disposal records"],
        related: ["Accounting", "Projects", "Inventory & Warehouse"]
      },
      "hr-payroll": {
        title: "HR & Payroll",
        badge: "People",
        description: "Coordinate employee records and essential people processes from one connected workspace.",
        capabilities: ["Employee records", "Leave and attendance", "Payroll processing", "Payslip management"],
        related: ["Accounting", "Projects"]
      },
      purchase: {
        title: "Purchase",
        badge: "Operations",
        description: "Manage supplier relationships, purchasing requests and approvals with clear oversight.",
        capabilities: ["Purchase requests", "Supplier records", "Approval workflows", "Purchase orders"],
        related: ["Inventory & Warehouse", "Accounting", "Sales & CRM"]
      },
      inventory: {
        title: "Inventory & Warehouse",
        badge: "Operations",
        description: "Track products, stock movement and warehouse activity with up-to-date inventory data.",
        capabilities: ["Live stock levels", "Warehouse transfers", "Batch and serial tracking", "Reorder rules"],
        related: ["Purchase", "Sales & CRM", "Manufacturing"]
      },
      manufacturing: {
        title: "Manufacturing",
        badge: "Operations",
        description: "Plan production and keep materials, work orders and shop-floor activity connected.",
        capabilities: ["Bills of materials", "Work orders", "Production tracking", "Material planning"],
        related: ["Inventory & Warehouse", "Purchase", "Accounting"]
      },
      projects: {
        title: "Projects",
        badge: "Operations",
        description: "Coordinate project work, budgets and people while keeping progress visible to your team.",
        capabilities: ["Project budgets", "Task planning", "Time tracking", "Cost reporting"],
        related: ["Accounting", "HR & Payroll", "Sales & CRM"]
      },
      "sales-crm": {
        title: "Sales & CRM",
        badge: "Sales",
        description: "Manage customer relationships and sales activity from the first lead through order fulfilment.",
        capabilities: ["Lead pipeline", "Customer history", "Quotations", "Sales orders"],
        related: ["Accounting", "Inventory & Warehouse", "Projects"]
      }
    };
    const moduleButtons = [...moduleExplorer.querySelectorAll(".erp-module-item")];
    const filterButtons = [...document.querySelectorAll(".erp-module-filter")];
    const moduleGroups = [...moduleExplorer.querySelectorAll(".erp-module-group")];
    const badge = document.querySelector("#erp-module-badge");
    const title = document.querySelector("#erp-module-title");
    const description = document.querySelector("#erp-module-description");
    const capabilities = document.querySelector("#erp-module-capabilities");
    const related = document.querySelector("#erp-module-related-list");
    const previewTitle = document.querySelector("#erp-module-preview-title");

    const selectModule = (button) => {
      const selectedModule = moduleDetails[button.dataset.moduleId];
      moduleButtons.forEach((moduleButton) => {
        const isSelected = moduleButton === button;
        moduleButton.classList.toggle("is-active", isSelected);
        moduleButton.setAttribute("aria-pressed", String(isSelected));
      });
      badge.textContent = selectedModule.badge;
      title.textContent = selectedModule.title;
      description.textContent = selectedModule.description;
      previewTitle.textContent = selectedModule.title;
      capabilities.replaceChildren(...selectedModule.capabilities.map((capability) => {
        const item = document.createElement("li");
        item.textContent = capability;
        return item;
      }));
      related.replaceChildren(...selectedModule.related.map((moduleName) => {
        const item = document.createElement("span");
        item.textContent = moduleName;
        return item;
      }));
    };

    moduleButtons.forEach((button) => {
      button.addEventListener("click", () => selectModule(button));
    });

    filterButtons.forEach((filterButton) => {
      filterButton.addEventListener("click", () => {
        const filter = filterButton.dataset.moduleFilter;
        filterButtons.forEach((button) => {
          const isActive = button === filterButton;
          button.classList.toggle("is-active", isActive);
          button.setAttribute("aria-pressed", String(isActive));
        });
        const visibleButtons = moduleButtons.filter((button) => {
          const categories = button.dataset.categories.split(" ");
          button.hidden = filter !== "all" && !categories.includes(filter);
          return !button.hidden;
        });
        moduleGroups.forEach((group) => {
          group.hidden = ![...group.querySelectorAll(".erp-module-item")].some((button) => !button.hidden);
        });
        if (!visibleButtons.some((button) => button.classList.contains("is-active"))) {
          selectModule(visibleButtons[0]);
        }
      });
    });
  }

  const cloudEmailAccordion = document.querySelector(".cloud-email-accordion");
  if (cloudEmailAccordion) {
    cloudEmailAccordion.querySelectorAll("article").forEach((article) => {
      const button = article.querySelector("button");
      const panel = article.querySelector("div");
      button.addEventListener("click", () => {
        const willOpen = button.getAttribute("aria-expanded") !== "true";
        cloudEmailAccordion.querySelectorAll("article").forEach((item) => {
          item.classList.remove("is-open");
          item.querySelector("button").setAttribute("aria-expanded", "false");
          item.querySelector("button span:last-child").textContent = "+";
          item.querySelector("div").hidden = true;
        });
        if (willOpen) {
          article.classList.add("is-open");
          button.setAttribute("aria-expanded", "true");
          button.querySelector("span:last-child").textContent = "×";
          panel.hidden = false;
        }
      });
    });
  }

  const infrastructureExplorer = document.querySelector(".infra-service-layout");
  if (infrastructureExplorer) {
    const services = {
      bridging: {
        title: "Building-to-building bridging",
        description: "Link sites across a campus, a yard or a city with long-distance wireless connections instead of trenching cable.",
        capabilities: ["Point-to-point links", "Point-to-multipoint", "Site surveys and alignment", "Redundant paths"]
      },
      servers: {
        title: "Servers, desktops and storage",
        description: "Equip your team with dependable server, desktop and storage platforms configured for the way your business works.",
        capabilities: ["Server supply and setup", "Desktop and workstation deployment", "Centralised data storage", "Maintenance and upgrades"]
      },
      networking: {
        title: "Wireless and networking",
        description: "Connect people, devices and systems with secure wired and wireless networks designed for reliable day-to-day performance.",
        capabilities: ["Network design and deployment", "Managed Wi-Fi coverage", "Secure network segmentation", "Monitoring and support"]
      },
      recovery: {
        title: "Disaster recovery",
        description: "Keep essential systems and data recoverable with practical backup and business continuity planning.",
        capabilities: ["Backup planning", "Recovery procedures", "Data protection", "Continuity testing"]
      },
      telephony: {
        title: "Telephone and automation",
        description: "Modernise business communications and connect phone systems with the tools your teams rely on.",
        capabilities: ["Business phone systems", "IP telephony", "Call routing and extensions", "Deployment and support"]
      }
    };
    const buttons = [...infrastructureExplorer.querySelectorAll(".infra-service-button")];
    const title = infrastructureExplorer.querySelector("#infra-service-title");
    const description = infrastructureExplorer.querySelector("#infra-service-description");
    const capabilities = infrastructureExplorer.querySelector("#infra-capabilities");
    const serviceLink = infrastructureExplorer.querySelector(".infra-service-link");
    const servicePages = {
      bridging: "building-to-building-bridging.html",
      servers: "servers-desktops-storage.html",
      networking: "wireless-networking.html",
      recovery: "disaster-recovery.html",
      telephony: "telephone-automation.html"
    };

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        const service = services[button.dataset.infraService];
        buttons.forEach((item) => {
          const isActive = item === button;
          item.classList.toggle("is-active", isActive);
          item.setAttribute("aria-pressed", String(isActive));
        });
        title.textContent = service.title;
        description.textContent = service.description;
        serviceLink.href = servicePages[button.dataset.infraService] || "#contact";
        capabilities.replaceChildren(...service.capabilities.map((capability) => {
          const item = document.createElement("li");
          item.textContent = capability;
          return item;
        }));
      });
    });
  }

  if (logoSlideshow) {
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
