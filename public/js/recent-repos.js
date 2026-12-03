const REQUEST_TIMEOUT = 8000;
class RecentRepos extends HTMLElement {
  static get observedAttributes() {
    return ["limit"];
  }
  constructor() {
    super();
    this.isLoading = false;
    this.repos = [];
    this.loadedAt = "";
    this.handleRefreshClick = this.handleRefreshClick.bind(this);
  }
  connectedCallback() {
    if (!this.list) {
      this.render();
    }
    this.refreshButton.addEventListener("click", this.handleRefreshClick);

    if (this.repos.length === 0) {
      this.loadRepos();
    }
  }
  disconnectedCallback() {
    this.refreshButton.removeEventListener("click", this.handleRefreshClick);
  }
  attributeChangedCallback(name) {
    if (name === "limit" && this.repos.length > 0) {
      this.showRepos();
    }
  }
  get username() {
    return this.getAttribute("username") || "khanggn";
  }
  get limit() {
    const limit = parseInt(this.getAttribute("limit"), 10);
    return limit > 0 ? limit : 5;
  }
  render() {
    const fragment = document.createDocumentFragment();
    this.list = document.createElement("ol");
    this.list.className = "recent-repos-list";
    this.refreshButton = document.createElement("button");
    this.refreshButton.type = "button";
    this.refreshButton.textContent = "Refresh";
    this.status = document.createElement("p");
    this.status.className = "recent-repos-status";
    this.status.setAttribute("role", "status");
    fragment.appendChild(this.list);
    fragment.appendChild(this.refreshButton);
    fragment.appendChild(this.status);
    this.replaceChildren(fragment);
  }
  handleRefreshClick() {
    if (this.isLoading) {
      return;
    }
    this.loadRepos();
  }
  async loadRepos() {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), REQUEST_TIMEOUT);
    this.isLoading = true;
    this.refreshButton.setAttribute("aria-disabled", "true");
    this.setStatus("Loading my recent GitHub activity…", "loading");
    try {
      const url = `https://api.github.com/users/${encodeURIComponent(this.username)}/repos?sort=pushed&per_page=30`;
      const response = await fetch(url, {
        headers: { Accept: "application/vnd.github+json" },
        signal: controller.signal,
      });
      if (!response.ok) {
        const error = new Error(`HTTP status ${response.status}`);
        error.name = "HttpError";
        error.status = response.status;
        throw error;
      }
      const data = await response.json();
      if (!Array.isArray(data)) {
        throw this.createDataError("Expected a list of repos.");
      }
      const repos = data.filter((repo) => this.isValidRepo(repo) && !repo.fork);
      if (repos.length === 0) {
        throw this.createDataError("No public repos to show.");
      }
      this.repos = repos;
      this.loadedAt = new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
      this.refreshButton.textContent = "Refresh";
      this.showRepos();
    } catch (error) {
      console.error("Could not load GitHub repos.", error);
      this.refreshButton.textContent = "Try again";
      this.setStatus(this.getErrorMessage(error), "error");
    } finally {
      clearTimeout(timeoutId);
      this.isLoading = false;
      this.refreshButton.removeAttribute("aria-disabled");
    }
  }
  createDataError(message) {
    const error = new Error(message);
    error.name = "DataError";
    return error;
  }
  isValidRepo(repo) {
    return (
      repo !== null &&
      typeof repo === "object" &&
      typeof repo.name === "string" &&
      typeof repo.html_url === "string" &&
      repo.html_url.startsWith("https://github.com/") &&
      typeof repo.pushed_at === "string" &&
      !Number.isNaN(Date.parse(repo.pushed_at)) &&
      (repo.language === null || typeof repo.language === "string")
    );
  }
  getErrorMessage(error) {
    if (error.name === "AbortError") {
      return "GitHub took too long to respond. Try again in a moment.";
    }
    if (error.name === "HttpError") {
      if (error.status === 403 || error.status === 429) {
        return "GitHub's hourly request limit was reached. Try again later, or visit my GitHub profile directly.";
      }
      if (error.status === 404) {
        return "That GitHub account couldn't be found.";
      }
      if (error.status >= 500) {
        return "GitHub is having trouble right now. Try again in a moment.";
      }
      return `GitHub returned an error (HTTP ${error.status}). Try again.`;
    }
    if (error.name === "DataError" || error.name === "SyntaxError") {
      return "GitHub sent back something unexpected. Try again in a moment.";
    }
    return "Couldn't load my GitHub activity. Check your connection and try again.";
  }
  showRepos() {
    const shown = this.repos.slice(0, this.limit);
    const fragment = document.createDocumentFragment();
    shown.forEach((repo) => {
      const item = document.createElement("li");
      const link = document.createElement("a");
      link.href = repo.html_url;
      link.textContent = repo.name;
      const meta = document.createElement("p");
      meta.className = "recent-repos-meta";
      const parts = [];
      if (repo.language) {
        parts.push(repo.language);
      }
      parts.push(`updated ${this.timeAgo(repo.pushed_at)}`);
      meta.textContent = parts.join(" · ");
      item.appendChild(link);
      item.appendChild(meta);
      fragment.appendChild(item);
    });
    this.list.replaceChildren(fragment);
    this.setStatus(`Showing my ${shown.length} most recently updated repos, as of ${this.loadedAt}.`, "success");
  }
  timeAgo(dateString) {
    const days = Math.floor((Date.now() - Date.parse(dateString)) / (1000 * 60 * 60 * 24));
    if (days <= 0) {
      return "today";
    }
    if (days === 1) {
      return "1 day ago";
    }
    if (days < 60) {
      return `${days} days ago`;
    }
    return `${Math.floor(days / 30)} months ago`;
  }
  setStatus(message, state) {
    this.status.textContent = message;
    this.status.dataset.state = state;
  }
}
customElements.define("recent-repos", RecentRepos);