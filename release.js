(async () => {
  try {
    const response = await fetch(
      "https://api.github.com/repos/mikemboehm/lawn-and-disorder-releases/releases/latest",
      { headers: { Accept: "application/vnd.github+json" }, cache: "no-cache" },
    );
    if (!response.ok) return;
    const release = await response.json();
    if (/^v\d+\.\d+\.\d+$/.test(release.tag_name) &&
        release.assets?.some((asset) => asset.name === "lawn-and-disorder.apk")) {
      document.querySelector("#latest-version").textContent = `Version ${release.tag_name.slice(1)} · Android APK`;
    }
  } catch {
    // The stable GitHub download link remains usable when version metadata is unavailable.
  }
})();
