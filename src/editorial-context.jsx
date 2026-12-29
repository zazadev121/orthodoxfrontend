import { adminWord } from "./localize.js";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { api } from "./api.js";
import { readContent, writeContent } from "./content-cache.js";
import { validLanguageText } from "./localized-saint-names.js";
import { mergeWords } from "./editorial.js";
import { baseEditorialWords } from "./editorial-words.js";
const Context = createContext(null);
export function EditorialProvider({ children }) {
  const [catalog, setCatalog] = useState(() => readContent("/cms/catalog") || {
    ready: null,
    authors: [],
    doctrines: [],
    blocks: [],
    editions: [],
  });
  const [version, setVersion] = useState(0),
    [error, setError] = useState(null);
  const request = useRef(0);
  const refresh = useCallback(async () => {
    const id = ++request.current;
    try {
      const next = await api("/cms/catalog");
      if (id === request.current) {
        setCatalog(next);
        writeContent("/cms/catalog", next?.ready ? next : null);
        setError(null);
        setVersion((v) => v + 1);
      }
      return next;
    } catch (e) {
      if (id === request.current) {
        if (e.message === "HTTP 404") {
          writeContent("/cms/catalog", null);
          setCatalog((old) => ({ ...old, ready: false }));
        }
        else setError(e);
      }
      throw e;
    }
  }, []);
  useEffect(() => {
    const reload = () => refresh().catch(() => {});
    reload();
    const onVisible = () => {
      if (document.visibilityState === "visible") reload();
    };
    const timer = setInterval(onVisible, 30000);
    const channel =
      typeof BroadcastChannel === "undefined"
        ? null
        : new BroadcastChannel("orthodox-editorial-updates");
    if (channel) channel.onmessage = reload;
    window.addEventListener("focus", reload);
    document.addEventListener("visibilitychange", onVisible);
    window.addEventListener("editorial-updated", reload);
    return () => {
      request.current++;
      clearInterval(timer);
      channel?.close();
      window.removeEventListener("focus", reload);
      document.removeEventListener("visibilitychange", onVisible);
      window.removeEventListener("editorial-updated", reload);
    };
  }, [refresh]);
  const value = {
    ...catalog,
    version,
    error,
    refresh,
    words: (base, prefix, language) =>
      mergeWords(base, catalog.blocks, prefix, language),
    text: (key, language, fallback = "") => {
      const b = catalog.blocks.find((row) => row.key === key);
      const value=adminWord(language, b?.[`text_${language}`], fallback);
      if (typeof value==="string" && fallback && /^general\.(?:nav|bottom|footer|synaxarion)/.test(key) && !validLanguageText(value,language)) return fallback;
      return value ?? fallback;
    },
    visible: (key) =>
      catalog.blocks.find((row) => row.key === `visibility.home.${key}`)
        ?.text_en !== "false",
  };
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
export function useEditorial() {
  const value = useContext(Context);
  if (!value) throw Error("EditorialProvider is required.");
  return value;
}
export function useEditorialWords(language) {
  const cms = useEditorial();
  return cms.words(baseEditorialWords(language), "editorial", language);
}
export function notifyEditorialChange() {
  window.dispatchEvent(new Event("editorial-updated"));
  if (typeof BroadcastChannel !== "undefined") {
    const c = new BroadcastChannel("orthodox-editorial-updates");
    c.postMessage({ changed: true });
    c.close();
  }
}
export function useEditorialResource(path, { enabled = true } = {}) {
  const { version } = useEditorial();
  const [state, setState] = useState(() => {
    const data = enabled ? readContent(path) : null;
    return { path: data ? path : null, data, error: null, loading: !data };
  });
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    if (!enabled) return;
    let active = true;
    const controller = new AbortController();
    setState((s) => {
      const data = s.path === path ? s.data : readContent(path);
      return { path, data, loading: !data, error: null };
    });
    api(path, { signal: controller.signal })
      .then((data) => {
        writeContent(path, data);
        if (active) setState({ path, data, error: null, loading: false });
      })
      .catch((error) => {
        if (error.status === 404) writeContent(path, null);
        if (active) setState((s) => ({ ...s, path, error, loading: false, data: error.status === 404 ? null : s.data }));
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, [path, version, enabled, attempt]);
  return { ...state, retry: () => setAttempt((v) => v + 1) };
}
