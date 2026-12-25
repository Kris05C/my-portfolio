import { createClient } from "https://esm.sh/@supabase/supabase-js@2.120.1";
import { SUPABASE_PUBLIC_KEY, SUPABASE_URL } from "./supabase-config.js";

const status = document.querySelector("#studio-status");
const authPanel = document.querySelector("#auth-panel");
const authGrid = document.querySelector(".auth-grid");
const recoveryForm = document.querySelector("#recovery-form");
const editorPanel = document.querySelector("#editor-panel");
const portfolioForm = document.querySelector("#portfolio-form");
const projectFields = document.querySelector("#project-fields");
const publishButton = document.querySelector("#publish-button");
const deletePortfolioButton = document.querySelector("#delete-portfolio-button");
const viewPortfolio = document.querySelector("#view-portfolio");
const publishState = document.querySelector("#publish-state");
const addProjectButton = document.querySelector("#add-project-button");
const maxProjects = 6;

const setStatus = (message, isError = false) => {
  status.textContent = message;
  status.dataset.error = String(isError);
};

const supabaseUrl = String(SUPABASE_URL || "").trim();
const supabaseKey = String(SUPABASE_PUBLIC_KEY || "").trim();
const hasValidSupabaseUrl = (() => {
  try {
    const parsed = new URL(supabaseUrl);
    return (parsed.protocol === "https:" || parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") && !supabaseUrl.includes("YOUR_PROJECT_ID");
  } catch {
    return false;
  }
})();

let supabase = null;
if (!hasValidSupabaseUrl || !supabaseKey || supabaseKey.includes("YOUR_SUPABASE")) {
  setStatus("Connect Supabase first: add your project URL and publishable/anon key in supabase-config.js.", true);
} else {
  try {
    supabase = createClient(supabaseUrl, supabaseKey, {
      auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true }
    });
  } catch (error) {
    setStatus(error.message || "Could not initialize Supabase client. Check supabase-config.js.", true);
  }
}

if (supabase) {
  let currentUser = null;
  let portfolio = null;
  let busy = false;
  let workspaceLoadingFor = null;
  let workspacePromise = null;
  let inRecovery = false;

  const setBusy = (value) => {
    busy = value;
    document.querySelectorAll(".studio-page button[type=submit], #publish-button, #delete-portfolio-button, #signout-button, #add-project-button, #forgot-password-button, .project-remove").forEach((button) => {
      button.disabled = value;
    });
    deletePortfolioButton.disabled = value || !portfolio || !portfolio.id;
    updateProjectLimit();
  };

  const makeProjectField = (project = {}) => {
    const wrapper = document.createElement("section");
    wrapper.className = "project-fields";
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "project-remove";
    remove.textContent = "Remove";
    remove.disabled = busy;
    remove.setAttribute("aria-label", "Remove this project");
    remove.addEventListener("click", () => {
      wrapper.remove();
      updateProjectLimit();
    });
    wrapper.append(remove);
    const fields = [
      ["title", "Project name", "text", 100, project.title || "", ""],
      ["description", "Short description", "textarea", 500, project.description || "", ""],
      ["url", "Project URL (optional)", "url", 300, project.url || "", "https://example.com"],
      ["stack", "Tools / technologies (optional)", "text", 160, project.stack || "", ""]
    ];
    fields.forEach(([name, labelText, type, maxLength, value, placeholder]) => {
      const label = document.createElement("label");
      label.textContent = labelText;
      const input = document.createElement(type === "textarea" ? "textarea" : "input");
      if (type !== "textarea") input.type = type;
      if (type === "textarea") input.rows = 3;
      if (placeholder) input.placeholder = placeholder;
      input.name = name;
      input.maxLength = maxLength;
      input.value = value;
      input.required = name === "title";
      label.append(input);
      wrapper.append(label);
    });
    projectFields.append(wrapper);
    updateProjectLimit();
  };

  const updateProjectLimit = () => {
    addProjectButton.disabled = projectFields.children.length >= maxProjects || busy;
    addProjectButton.textContent = projectFields.children.length >= maxProjects ? "Maximum of 6 projects" : "＋ Add a project";
  };

  const readProjects = () => Array.from(projectFields.querySelectorAll(".project-fields")).map((card) => {
    const read = (name) => card.querySelector(`[name="${name}"]`).value.trim();
    return { title: read("title"), description: read("description"), url: read("url"), stack: read("stack") };
  });

  const renderProjects = (projects) => {
    projectFields.replaceChildren();
    (Array.isArray(projects) ? projects.slice(0, maxProjects) : []).forEach(makeProjectField);
    updateProjectLimit();
  };

  const renderPortfolio = (row) => {
    portfolio = row;
    portfolioForm.elements.name.value = row.name || "";
    portfolioForm.elements.headline.value = row.headline || "";
    portfolioForm.elements.bio.value = row.bio || "";
    portfolioForm.elements.location.value = row.location || "";
    portfolioForm.elements.website_url.value = row.website_url || "";
    portfolioForm.elements.theme.value = row.theme || "aurora";
    renderProjects(row.projects);
    publishState.textContent = row.published ? "Published — visible to everyone." : "Draft — only you can see this.";
    publishButton.textContent = row.published ? "Unpublish portfolio" : "Publish portfolio";
    deletePortfolioButton.disabled = busy || !row.id;
    const isLive = Boolean(row.published && row.id);
    viewPortfolio.hidden = !isLive;
    viewPortfolio.href = isLive ? `portfolio.html?id=${encodeURIComponent(row.id)}` : "portfolio.html";
  };

  const resetToSignedOut = (statusMessage = "You are signed out.", isError = false) => {
    currentUser = null;
    portfolio = null;
    workspaceLoadingFor = null;
    inRecovery = false;
    editorPanel.hidden = true;
    authPanel.hidden = false;
    authGrid.hidden = false;
    recoveryForm.hidden = true;
    portfolioForm.reset();
    renderProjects([]);
    publishState.textContent = "";
    publishButton.textContent = "Publish portfolio";
    viewPortfolio.hidden = true;
    viewPortfolio.href = "portfolio.html";
    setStatus(statusMessage, isError);
  };

  const openWorkspace = (user) => {
    if (!user) return Promise.resolve();
    if (workspaceLoadingFor === user.id && workspacePromise) return workspacePromise;
    workspaceLoadingFor = user.id;
    setStatus("Loading your private portfolio…");
    workspacePromise = (async () => {
      try {
        const { data, error } = await supabase.from("portfolios").select("*").eq("user_id", user.id).maybeSingle();
        if (error) throw error;
        currentUser = user;
        authPanel.hidden = true;
        editorPanel.hidden = false;
        if (data) {
          renderPortfolio(data);
        } else {
          renderPortfolio({ user_id: user.id, name: "", headline: "", bio: "", location: "", website_url: "", theme: "aurora", projects: [], published: false });
        }
        setStatus(`Signed in as ${user.email || "your account"}. Your changes are saved in your Supabase project.`);
      } catch (error) {
        currentUser = null;
        portfolio = null;
        editorPanel.hidden = true;
        authPanel.hidden = false;
        throw error;
      } finally {
        workspaceLoadingFor = null;
        workspacePromise = null;
      }
    })();
    return workspacePromise;
  };

  const submitAuth = async (form, action) => {
    if (busy) return;
    setBusy(true);
    setStatus("");
    try {
      const formData = new FormData(form);
      const email = String(formData.get("email") || "").trim();
      const password = String(formData.get("password") || "");
      if (action === "signup") {
        const consent = document.querySelector("#signup-consent");
        if (!consent.checked) throw new Error("Please confirm you understand the portfolio visibility before signing up.");
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: new URL("studio.html", window.location.href).href }
        });
        if (error) throw error;
        if (data.session && data.user) await openWorkspace(data.user);
        else setStatus("Account created. Check your email and confirm your address, then sign in here.");
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        if (data.user) await openWorkspace(data.user);
      }
    } catch (error) {
      setStatus(error.message || "We couldn't complete that request. Please try again.", true);
    } finally {
      setBusy(false);
    }
  };

  document.querySelector("#signup-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (event.currentTarget.reportValidity()) submitAuth(event.currentTarget, "signup");
  });
  document.querySelector("#signin-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (event.currentTarget.reportValidity()) submitAuth(event.currentTarget, "signin");
  });

  document.querySelector("#forgot-password-button").addEventListener("click", async () => {
    const email = document.querySelector("#signin-email");
    if (busy || !email.reportValidity()) return;
    setBusy(true);
    setStatus("Sending a password reset email…");
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email.value.trim(), {
        redirectTo: new URL("studio.html", window.location.href).href
      });
      if (error) throw error;
      setStatus("If that account exists, a password reset link will arrive by email.");
    } catch (error) {
      setStatus(error.message || "Could not request a password reset.", true);
    } finally {
      setBusy(false);
    }
  });

  const clearAuthUrlParams = () => {
    if (window.location.hash || window.location.search.includes("code=") || window.location.search.includes("error")) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  const showRecoveryForm = () => {
    inRecovery = true;
    authPanel.hidden = false;
    editorPanel.hidden = true;
    authGrid.hidden = true;
    recoveryForm.hidden = false;
    setStatus("Choose a new password for your account.");
  };

  recoveryForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (busy || !recoveryForm.reportValidity()) return;
    const password = recoveryForm.elements.password.value;
    if (password !== recoveryForm.elements["confirm-password"].value) {
      setStatus("The passwords do not match.", true);
      return;
    }
    setBusy(true);
    setStatus("Updating your password…");
    try {
      const { data, error } = await supabase.auth.updateUser({ password });
      if (error) throw error;
      inRecovery = false;
      recoveryForm.reset();
      recoveryForm.hidden = true;
      authGrid.hidden = false;
      clearAuthUrlParams();
      if (data.user) await openWorkspace(data.user);
      setStatus("Your password was updated.");
    } catch (error) {
      setStatus(error.message || "Could not update your password.", true);
    } finally {
      setBusy(false);
    }
  });

  const hashParams = new URLSearchParams(window.location.hash.slice(1));
  const searchParams = new URLSearchParams(window.location.search);
  const urlAuthError = hashParams.get("error_description") || searchParams.get("error_description") || hashParams.get("error") || searchParams.get("error");
  const recoveryRequested = hashParams.get("type") === "recovery" && !urlAuthError;

  supabase.auth.onAuthStateChange((event, session) => {
    if (event === "PASSWORD_RECOVERY") {
      showRecoveryForm();
    } else if (event === "SIGNED_IN" && session && session.user && !inRecovery) {
      clearAuthUrlParams();
      if (!currentUser || currentUser.id !== session.user.id) {
        openWorkspace(session.user).catch((error) => {
          setStatus(error.message || "Could not load your portfolio workspace.", true);
        });
      }
    } else if (event === "SIGNED_OUT") {
      resetToSignedOut();
    }
  });

  const savePortfolio = async (event, published = portfolio ? portfolio.published : false) => {
    if (event) event.preventDefault();
    if (busy || !currentUser || !portfolio || !portfolioForm.reportValidity()) return;
    if (published !== portfolio.published) {
      const action = published ? "Publish this portfolio? Anyone with its link will be able to view your profile and projects." : "Unpublish your portfolio? The public page will no longer be available.";
      if (!window.confirm(action)) return;
    }
    const projects = readProjects();
    if (projects.some((project) => project.url && !/^https?:\/\//i.test(project.url))) {
      setStatus("Project links must start with https:// or http://.", true);
      return;
    }
    const formData = new FormData(portfolioForm);
    const payload = {
      user_id: currentUser.id,
      name: String(formData.get("name")).trim(),
      headline: String(formData.get("headline")).trim(),
      bio: String(formData.get("bio")).trim(),
      location: String(formData.get("location") || "").trim(),
      website_url: String(formData.get("website_url") || "").trim(),
      theme: String(formData.get("theme")),
      projects,
      published
    };
    if (!payload.name || !payload.headline || !payload.bio) {
      setStatus("Please enter your name, headline, and introduction before saving.", true);
      return;
    }
    if (payload.website_url && !/^https?:\/\//i.test(payload.website_url)) {
      setStatus("Your website link must start with https:// or http://.", true);
      return;
    }
    setBusy(true);
    setStatus(published === portfolio.published ? "Saving your portfolio…" : published ? "Publishing your portfolio…" : "Unpublishing your portfolio…");
    try {
      const { data, error } = await supabase.from("portfolios").upsert(payload, { onConflict: "user_id" }).select("*").single();
      if (error) throw error;
      renderPortfolio(data);
      setStatus(data.published ? "Your changes are saved and your portfolio is public." : "Your changes are saved as a private draft.");
    } catch (error) {
      setStatus(error.message || "Your changes could not be saved.", true);
    } finally {
      setBusy(false);
    }
  };
  portfolioForm.addEventListener("submit", (event) => savePortfolio(event));

  publishButton.addEventListener("click", async () => {
    if (!portfolio) return;
    savePortfolio(null, !portfolio.published);
  });

  deletePortfolioButton.addEventListener("click", async () => {
    if (busy || !portfolio || !portfolio.id) return;
    if (!window.confirm("Permanently delete your portfolio and all its saved profile and project details? This cannot be undone.")) return;
    setBusy(true);
    setStatus("Deleting your portfolio data…");
    try {
      const { error } = await supabase.from("portfolios").delete().eq("user_id", currentUser.id);
      if (error) throw error;
      renderPortfolio({ user_id: currentUser.id, name: "", headline: "", bio: "", location: "", website_url: "", theme: "aurora", projects: [], published: false });
      setStatus("Your saved portfolio data has been deleted.");
    } catch (error) {
      setStatus(error.message || "Your portfolio data could not be deleted.", true);
    } finally {
      setBusy(false);
    }
  });

  addProjectButton.addEventListener("click", () => {
    if (projectFields.children.length < maxProjects) makeProjectField();
  });

  document.querySelector("#signout-button").addEventListener("click", async () => {
    if (busy) return;
    setBusy(true);
    try {
      const { error } = await supabase.auth.signOut();
      if (error) throw error;
      resetToSignedOut();
    } catch (error) {
      setStatus(error.message || "Could not sign out. Please try again.", true);
    } finally {
      setBusy(false);
    }
  });

  if (urlAuthError) {
    clearAuthUrlParams();
    setStatus(urlAuthError, true);
  } else if (recoveryRequested) {
    showRecoveryForm();
  } else {
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) throw error;
      if (data.session && data.session.user) return openWorkspace(data.session.user);
      setStatus("Sign up with email confirmation or sign in to manage your portfolio.");
    }).catch((error) => {
      authPanel.hidden = false;
      editorPanel.hidden = true;
      setStatus(error.message || "Could not initialize your account session.", true);
    });
  }
}
