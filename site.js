const repo = "juicedjugs/osrsmax-releases";
const mac = document.querySelector("#mac");
const windows = document.querySelector("#windows");
const version = document.querySelector("#version");

// Always leave working, versioned download links in the HTML. Only move both
// buttons together when a complete new release is available on this repo.
async function refreshDownloads() {
  try {
    const response = await fetch("https://api.github.com/repos/" + repo + "/releases/latest", {
      credentials: "omit",
      referrerPolicy: "no-referrer",
      signal: AbortSignal.timeout(7000),
    });
    if (!response.ok) return;
    const { tag_name: tag, draft, prerelease, assets } = await response.json();
    if (draft || prerelease || !/^v\d+\.\d+\.\d+$/.test(tag)) return;
    const url =
      "https://github.com/" + repo + "/releases/download/" + tag + "/OSRS-Max-" + tag.slice(1);
    const urls = [url + "-macOS-universal.zip", url + "-Windows-x64-setup.exe"];
    if (
      !urls.every((href) =>
        assets.some((a) => a.browser_download_url === href && a.state === "uploaded" && a.size > 0),
      )
    )
      return;
    [mac.href, windows.href] = urls;
    version.textContent = tag;
  } catch {
    // Rate limits and offline browsing leave the bundled links intact.
  }
}
refreshDownloads();
if (/Win/i.test(navigator.userAgentData?.platform || navigator.platform)) {
  document.documentElement.classList.add("pc");
}

const preview = document.querySelector("#preview");
const screenLink = document.querySelector(".screen");
const switcher = document.querySelector(".switcher");
const buttons = switcher.querySelectorAll("button");
for (const button of buttons) {
  button.addEventListener("click", () => {
    for (const item of buttons) item.setAttribute("aria-pressed", String(item === button));
    preview.src = "assets/" + button.dataset.view + ".png";
    preview.alt = button.dataset.alt;
    screenLink.href = preview.src;
  });
}
switcher.hidden = false;

function showDialog(link, dialog, prepare) {
  if (!dialog.showModal) return;
  link.setAttribute("aria-haspopup", "dialog");
  link.addEventListener("click", (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    prepare?.();
    dialog.showModal();
  });
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      dialog.close();
  });
}
showDialog(document.querySelector("#help"), document.querySelector("#guide"));
const viewer = document.querySelector("#viewer");
showDialog(screenLink, viewer, () => {
  const full = viewer.querySelector("img");
  full.src = preview.src;
  full.alt = preview.alt;
});
