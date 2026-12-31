export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fallback abaixo — essencial para file:// offline
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    ta.style.top = "0";
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export function downloadBlob(content: string, filename: string, mime = "text/plain;charset=utf-8") {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function downloadOfflineGallery() {
  const clone = document.documentElement.cloneNode(true) as HTMLElement;
  clone.setAttribute("data-theme", document.documentElement.getAttribute("data-theme") || "light");
  const root = clone.querySelector("#root");
  if (root) root.innerHTML = "";
  clone.querySelectorAll("[data-portal-transient]").forEach((n) => n.remove());
  const html = "<!doctype html>\n" + clone.outerHTML;
  downloadBlob(html, "colecao-sinal-galeria-offline.html", "text/html;charset=utf-8");
}
