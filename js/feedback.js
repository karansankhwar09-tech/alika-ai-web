// Live GitHub Discussions (Giscus) Integration with safe error handling
const GISCUS_CONFIG = {
  repo: "karansankhwar09-tech/alika-ai-web",
  repoId: "R_kgDOUqWz1g",
  category: "General",
  categoryId: "DIC_kwDOUqWz1s4DLt_N",
  mapping: "pathname",
  strict: "0",
  reactionsEnabled: "1",
  emitMetadata: "0",
  inputPosition: "top",
  theme: "transparent_dark",
  lang: "en",
  loading: "lazy"
};

function restoreGiscusFallback(placeholder) {
  if (!placeholder) return;
  placeholder.style.display = "block";
}

function initGiscus() {
  const thread = document.getElementById("giscus-thread");
  const placeholder = document.getElementById("giscus-placeholder");
  if (!thread || !GISCUS_CONFIG.repoId || !GISCUS_CONFIG.categoryId) return;

  // Keep graceful fallback visible if Giscus cannot reach GitHub or returns empty JSON
  window.addEventListener("message", function(event) {
    if (event.origin !== "https://giscus.app") return;
    const data = event.data && event.data.giscus;
    if (data && data.error) {
      const msg = String(data.error);
      if (/unexpected end of json|failed to execute 'json'|network|fetch/i.test(msg)) {
        const frame = thread.querySelector("iframe.giscus-frame");
        if (frame) frame.remove();
        restoreGiscusFallback(placeholder);
      }
    }
  });

  // Only attempt remote Giscus embed on http(s) origins where cross-origin frames work cleanly
  if (window.location.protocol !== "http:" && window.location.protocol !== "https:") {
    restoreGiscusFallback(placeholder);
    return;
  }

  const s = document.createElement("script");
  s.src = "https://giscus.app/client.js";
  s.setAttribute("data-repo", GISCUS_CONFIG.repo);
  s.setAttribute("data-repo-id", GISCUS_CONFIG.repoId);
  s.setAttribute("data-category", GISCUS_CONFIG.category);
  s.setAttribute("data-category-id", GISCUS_CONFIG.categoryId);
  s.setAttribute("data-mapping", GISCUS_CONFIG.mapping);
  s.setAttribute("data-strict", GISCUS_CONFIG.strict);
  s.setAttribute("data-reactions-enabled", GISCUS_CONFIG.reactionsEnabled);
  s.setAttribute("data-emit-metadata", GISCUS_CONFIG.emitMetadata);
  s.setAttribute("data-input-position", GISCUS_CONFIG.inputPosition);
  s.setAttribute("data-theme", GISCUS_CONFIG.theme);
  s.setAttribute("data-lang", GISCUS_CONFIG.lang);
  s.setAttribute("data-loading", GISCUS_CONFIG.loading);
  s.crossOrigin = "anonymous";
  s.async = true;

  s.onload = function() {
    if (placeholder && thread.querySelector("iframe.giscus-frame")) {
      placeholder.style.display = "none";
    }
  };
  s.onerror = function() {
    restoreGiscusFallback(placeholder);
  };

  thread.appendChild(s);
}

initGiscus();
