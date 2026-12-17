import { createClient } from "https://esm.sh/@supabase/supabase-js@2.120.1";
import { SUPABASE_PUBLIC_KEY, SUPABASE_URL } from "./supabase-config.js";

const status = document.querySelector("#portfolio-status");
const content = document.querySelector("#portfolio-content");
const errorPanel = document.querySelector("#portfolio-error");

const showUnavailable = (message) => {
  status.hidden = true;
  content.hidden = true;
  errorPanel.hidden = false;
  if (message) document.querySelector("#portfolio-error-message").textContent = message;
};

const addSafeLink = (element, value) => {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return false;
    element.href = url.href;
    return true;
  } catch {
    return false;
  }
};

const renderProject = (project) => {
  const card = document.createElement("article");
  card.className = "public-project-card";
  const title = document.createElement("h3");
  title.textContent = project.title;
  const description = document.createElement("p");
  description.textContent = project.description || "";
  card.append(title, description);
  if (project.stack) {
    const stack = document.createElement("p");
    stack.className = "public-project-stack";
    stack.textContent = project.stack;
    card.append(stack);
  }
  const link = document.createElement("a");
  if (project.url && addSafeLink(link, project.url)) {
    link.textContent = "View project ↗";
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    card.append(link);
  }
  return card;
};

const renderPortfolio = (row) => {
  document.title = `${row.name} — Portfolio`;
  document.querySelector('meta[name="description"]').content = `${row.name}: ${row.headline}`;
  document.body.classList.add(`theme-${row.theme}`);
  document.querySelector("#public-name").textContent = row.name;
  document.querySelector("#public-headline").textContent = row.headline;
  document.querySelector("#public-bio").textContent = row.bio;
  const location = document.querySelector("#public-location");
  location.textContent = row.location || "INDEPENDENT";
  const website = document.querySelector("#public-website");
  if (row.website_url && addSafeLink(website, row.website_url)) website.hidden = false;
  const projects = Array.isArray(row.projects) ? row.projects.filter((project) => project && typeof project.title === "string" && project.title.trim()) : [];
  if (projects.length) {
    const list = document.querySelector("#public-projects");
    projects.slice(0, 6).forEach((project) => list.append(renderProject(project)));
    document.querySelector("#public-projects-section").hidden = false;
  }
  status.hidden = true;
  content.hidden = false;
};

const portfolioId = new URLSearchParams(window.location.search).get("id");
if (!portfolioId) {
  showUnavailable("This portfolio link is missing its ID. Ask the owner for the correct published link.");
} else if (SUPABASE_URL.includes("YOUR_PROJECT_ID") || SUPABASE_PUBLIC_KEY.includes("YOUR_SUPABASE")) {
  showUnavailable("The portfolio service has not been connected yet.");
} else {
  const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLIC_KEY);
  supabase.from("portfolios").select("id,name,headline,bio,location,website_url,theme,projects,published")
    .eq("id", portfolioId)
    .eq("published", true)
    .maybeSingle()
    .then(({ data, error }) => {
      if (error) throw error;
      if (!data) return showUnavailable("This portfolio is private, unpublished, or the link is incorrect.");
      renderPortfolio(data);
    })
    .catch(() => showUnavailable("We couldn't load this portfolio right now. Please try again later."));
}
