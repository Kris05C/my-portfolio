(() => {
  const root = document.documentElement;
  root.classList.add("js");

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  const preloader = document.querySelector("#preloader");
  const skipIntro = document.querySelector(".loader-skip");
  let introFinished = false;
  const finishIntro = () => {
    if (introFinished) return;
    introFinished = true;
    root.classList.add("intro-done");
    if (preloader) {
      preloader.setAttribute("aria-hidden", "true");
      preloader.classList.add("is-done");
      window.setTimeout(() => preloader.remove(), 450);
    }
  };
  if (skipIntro) skipIntro.addEventListener("click", finishIntro);
  if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    finishIntro();
  } else {
    if (document.readyState === "complete") window.setTimeout(finishIntro, 450);
    else window.addEventListener("load", () => window.setTimeout(finishIntro, 450), { once: true });
    window.setTimeout(finishIntro, 1400);
  }

  const nav = document.querySelector(".primary-nav");
  const toggle = document.querySelector(".menu-toggle");
  const navLinks = nav ? Array.from(nav.querySelectorAll('a[href^="#"]')) : [];
  const closeMenu = () => {
    if (!nav || !toggle) return;
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };
  const setActiveLink = (link) => {
    if (!link || !nav) return;
    nav.querySelectorAll("a").forEach((item) => item.classList.toggle("active", item === link));
    const indicator = nav.querySelector(".nav-indicator");
    if (indicator && window.innerWidth > 760) {
      indicator.style.width = `${link.offsetWidth}px`;
      indicator.style.transform = `translateX(${link.offsetLeft}px)`;
    }
  };
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    });
    nav.addEventListener("click", (event) => {
      const link = event.target.closest("a");
      if (link) {
        setActiveLink(link);
        closeMenu();
      }
    });
    document.addEventListener("click", (event) => {
      if (!nav.contains(event.target) && !toggle.contains(event.target)) closeMenu();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        closeMenu();
        toggle.focus();
      }
    });
    window.addEventListener("resize", () => {
      const active = nav.querySelector("a.active");
      if (active) setActiveLink(active);
    });
    const initialActive = nav.querySelector("a.active") || navLinks[0];
    if (initialActive) {
      setActiveLink(initialActive);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => setActiveLink(nav.querySelector("a.active") || initialActive));
      }
    }
  }

  const progress = document.querySelector(".scroll-progress span");
  let scrollQueued = false;
  const updateScroll = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    if (progress) progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
    if (max > 0 && window.scrollY >= max - 4 && navLinks.length) {
      setActiveLink(navLinks[navLinks.length - 1]);
    }
    scrollQueued = false;
  };
  window.addEventListener("scroll", () => {
    if (!scrollQueued) {
      window.requestAnimationFrame(updateScroll);
      scrollQueued = true;
    }
  }, { passive: true });
  updateScroll();

  if ("IntersectionObserver" in window && navLinks.length) {
    const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);
    const sectionObserver = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActiveLink(navLinks.find((link) => link.hash === `#${visible.target.id}`));
    }, { rootMargin: "-25% 0px -60% 0px", threshold: [0, .1, .4, .75] });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  const motionQuery = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
  const canvas = document.querySelector("#particle-canvas");
  const context = canvas && canvas.getContext ? canvas.getContext("2d") : null;
  if (canvas && context) {
    let width = 0;
    let height = 0;
    let particles = [];
    let frameId = 0;
    let heroVisible = true;
    const reducedMotion = motionQuery && motionQuery.matches;
    const isActive = () => !reducedMotion && heroVisible && !document.hidden;
    const stopLoop = () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };
    const startLoop = () => {
      if (!frameId && isActive()) frameId = window.requestAnimationFrame(paint);
    };
    const resizeCanvas = () => {
      const bounds = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.max(1, Math.floor(width * ratio));
      canvas.height = Math.max(1, Math.floor(height * ratio));
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      const count = Math.min(64, Math.max(24, Math.floor(width / 18)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.5 + .4,
        dx: (Math.random() - .5) * .22,
        dy: (Math.random() - .5) * .22,
        alpha: Math.random() * .45 + .15
      }));
      stopLoop();
      paint();
    };
    const paint = () => {
      frameId = 0;
      context.clearRect(0, 0, width, height);
      particles.forEach((particle, index) => {
        if (!reducedMotion) {
          particle.x += particle.dx;
          particle.y += particle.dy;
          if (particle.x < 0 || particle.x > width) particle.dx *= -1;
          if (particle.y < 0 || particle.y > height) particle.dy *= -1;
        }
        context.beginPath();
        context.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
        context.fillStyle = `rgba(102,241,226,${particle.alpha})`;
        context.fill();
        for (let next = index + 1; next < particles.length; next += 1) {
          const other = particles[next];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < 95) {
            context.beginPath();
            context.moveTo(particle.x, particle.y);
            context.lineTo(other.x, other.y);
            context.strokeStyle = `rgba(126,157,212,${(1 - distance / 95) * .09})`;
            context.stroke();
          }
        }
      });
      startLoop();
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) stopLoop();
      else startLoop();
    });
    const heroSection = document.querySelector("#home");
    if ("IntersectionObserver" in window && heroSection) {
      const heroObserver = new IntersectionObserver((entries) => {
        heroVisible = entries[0] ? entries[0].isIntersecting : true;
        if (heroVisible) startLoop();
        else stopLoop();
      }, { threshold: 0 });
      heroObserver.observe(heroSection);
    }
  }

  if (window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const glow = document.querySelector(".cursor-glow");
    if (glow) {
      root.classList.add("cursor-on", "cursor-hidden");
      let pointerFrame = 0;
      document.addEventListener("pointermove", (event) => {
        if (event.pointerType && event.pointerType !== "mouse") return;
        root.classList.remove("cursor-hidden");
        if (pointerFrame) return;
        pointerFrame = window.requestAnimationFrame(() => {
          glow.style.left = `${event.clientX}px`;
          glow.style.top = `${event.clientY}px`;
          pointerFrame = 0;
        });
      }, { passive: true });
      document.documentElement.addEventListener("pointerleave", () => root.classList.add("cursor-hidden"));
      window.addEventListener("blur", () => root.classList.add("cursor-hidden"));
    }
  }

  const dialog = document.querySelector(".project-dialog");
  const closeDialog = dialog && dialog.querySelector(".dialog-close");
  if (dialog) {
    let lastTrigger = null;
    const dialogLink = dialog.querySelector(".dialog-link");
    const hideDialog = () => {
      if (typeof dialog.close === "function") {
        if (dialog.open) dialog.close();
      } else {
        dialog.removeAttribute("open");
        if (lastTrigger) lastTrigger.focus();
      }
    };
    document.querySelectorAll(".project-details").forEach((button) => {
      button.addEventListener("click", () => {
        lastTrigger = button;
        dialog.querySelector("#dialog-title").textContent = button.dataset.title || "Project";
        dialog.querySelector(".dialog-description").textContent = button.dataset.description || "";
        dialog.querySelector(".dialog-stack").textContent = button.dataset.stack || "";
        if (dialogLink) {
          const cardLink = button.closest(".project-foot")?.querySelector("a");
          if (cardLink && cardLink.href) {
            dialogLink.href = cardLink.href;
            dialogLink.hidden = false;
          } else {
            dialogLink.hidden = true;
          }
        }
        if (typeof dialog.showModal === "function") dialog.showModal();
        else dialog.setAttribute("open", "");
        if (closeDialog) closeDialog.focus();
      });
    });
    if (closeDialog) closeDialog.addEventListener("click", hideDialog);
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) hideDialog();
    });
    dialog.addEventListener("close", () => {
      if (lastTrigger) {
        lastTrigger.focus();
        lastTrigger = null;
      }
    });
  }

  const form = document.querySelector("#contact-form");
  const feedback = document.querySelector("#form-feedback");
  if (form && feedback) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const formData = new FormData(form);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const message = String(formData.get("message") || "").trim();
      if (!name || !email || !message) {
        feedback.textContent = "Please complete each field before continuing.";
        return;
      }
      const subject = `Portfolio message from ${name}`;
      const body = `Hi Krishna,\n\n${message}\n\n— ${name}\n${email}`;
      const mailto = `mailto:chaurasiyakrishn05@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      feedback.textContent = "Your email app should open with this message. Nothing has been sent yet; send it from your email app.";
    });
  }
})();
