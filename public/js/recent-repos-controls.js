const recentRepos = document.querySelector("recent-repos");
const limitToggle = document.querySelector("#repos-limit-toggle");
const LIMIT_KEY = "hw6-recent-repos-limit";
const FEWER = "3";
const MORE = "8";
function getSavedLimit() {
  try {
    const saved = localStorage.getItem(LIMIT_KEY);
    if (saved === FEWER || saved === MORE) {
      return saved;
    }
  } catch (error) {
  }
  return FEWER;
}
function saveLimit(limit) {
  try {
    localStorage.setItem(LIMIT_KEY, limit);
  } catch (error) {
  }
}
function applyLimit(limit) {
  recentRepos.setAttribute("limit", limit);
  limitToggle.textContent = limit === MORE ? "Show fewer repos" : "Show more repos";
}
limitToggle.addEventListener("click", () => {
  const nextLimit = recentRepos.getAttribute("limit") === MORE ? FEWER : MORE;
  applyLimit(nextLimit);
  saveLimit(nextLimit);
});
applyLimit(getSavedLimit());
limitToggle.hidden = false;