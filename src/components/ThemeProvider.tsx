"use client";

import { useEffect } from "react";
import { fetchAndActivate, getRemoteConfig, getString } from "firebase/remote-config";
import app from "@/lib/firebase";

export const SUPPORTED_THEMES = ["light", "dark"] as const;
export type SiteTheme = (typeof SUPPORTED_THEMES)[number];

const STORAGE_KEY = "pinaka_site_theme";
const DEFAULT_THEME: SiteTheme = "light";

function isSupportedTheme(value: string | null | undefined): value is SiteTheme {
  return SUPPORTED_THEMES.includes(value as SiteTheme);
}

function applyTheme(theme: SiteTheme) {
  document.documentElement.setAttribute("data-theme", theme);
}

export default function ThemeProvider() {
  useEffect(() => {
    // 1. Optional URL override for instant preview (?theme=dark or ?theme=light)
    const params = new URLSearchParams(window.location.search);
    const urlTheme = params.get("theme")?.toLowerCase();
    if (isSupportedTheme(urlTheme)) {
      applyTheme(urlTheme);
      return;
    }

    // 2. Apply cached theme immediately to avoid flash before Remote Config resolves
    try {
      const cached = localStorage.getItem(STORAGE_KEY)?.toLowerCase();
      if (isSupportedTheme(cached)) {
        applyTheme(cached);
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }

    // 3. Fetch & activate from Firebase Remote Config
    let cancelled = false;
    async function syncRemoteTheme() {
      try {
        const remoteConfig = getRemoteConfig(app);
        remoteConfig.settings.minimumFetchIntervalMillis = 60_000; // 1 minute
        remoteConfig.defaultConfig = {
          site_theme: DEFAULT_THEME,
        };

        await fetchAndActivate(remoteConfig);
        if (cancelled) return;

        const remoteTheme = getString(remoteConfig, "site_theme").trim().toLowerCase();
        const resolved: SiteTheme = isSupportedTheme(remoteTheme) ? remoteTheme : DEFAULT_THEME;

        applyTheme(resolved);
        try {
          localStorage.setItem(STORAGE_KEY, resolved);
        } catch {
          // Ignore storage errors
        }
      } catch (err) {
        console.warn("Firebase Remote Config theme fetch failed, using default:", err);
      }
    }

    syncRemoteTheme();
    return () => {
      cancelled = true;
    };
  }, []);

  return null;
}
