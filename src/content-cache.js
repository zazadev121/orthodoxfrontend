// Keeps the last public content on the device so pages open at once and refresh behind.
const prefix = "content-cache:v1:";

export function readContent(path) {
  try {
    return JSON.parse(localStorage.getItem(prefix + path)) ?? null;
  } catch {
    return null;
  }
}

export function writeContent(path, data) {
  try {
    if (data == null) localStorage.removeItem(prefix + path);
    else localStorage.setItem(prefix + path, JSON.stringify(data));
  } catch {
    // Storage is full or blocked: the site still loads from the network.
  }
}
