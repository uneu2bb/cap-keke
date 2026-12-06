"use client";

import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import { storeSettings as defaults } from "@/lib/mock-data";
import { StoreSettings } from "@/types";

export interface AppSettings extends StoreSettings {
  top_text?: string;
  bottom_text?: string;
  logo_url?: string;
}

interface SettingsContextType {
  settings: AppSettings;
  updateSettings: (partial: Partial<AppSettings>) => void;
  refresh: () => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

function loadSettings(): AppSettings {
  if (typeof window === "undefined") return { ...defaults, top_text: "", bottom_text: "" };
  try {
    const saved = localStorage.getItem("rc_settings");
    const top = localStorage.getItem("rc_top_text") || "";
    const bottom = localStorage.getItem("rc_footer") || localStorage.getItem("rc_bottom_text") || "";
    const logo = localStorage.getItem("rc_logo") || defaults.logo_url;
    const base = saved ? { ...defaults, ...JSON.parse(saved) } : { ...defaults };
    return {
      ...base,
      top_text: top,
      bottom_text: bottom || "",
      logo_url: logo,
      whatsapp_number:
        base.whatsapp_number === "963900000000" ? "" : (base.whatsapp_number || ""),
    };
  } catch {
    return { ...defaults, top_text: "", bottom_text: "", whatsapp_number: "" };
  }
}

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<AppSettings>(loadSettings);

  const refresh = useCallback(() => {
    setSettings(loadSettings());
  }, []);

  useEffect(() => {
    refresh();
    const onStorage = () => refresh();
    window.addEventListener("storage", onStorage);
    window.addEventListener("rc_settings_updated", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("rc_settings_updated", onStorage);
    };
  }, [refresh]);

  const updateSettings = useCallback((partial: Partial<AppSettings>) => {
    setSettings((prev) => {
      const next = { ...prev, ...partial };
      try {
        const { top_text, bottom_text, ...rest } = next;
        localStorage.setItem("rc_settings", JSON.stringify(rest));
        if (top_text !== undefined) localStorage.setItem("rc_top_text", top_text);
        if (bottom_text !== undefined) {
          localStorage.setItem("rc_footer", bottom_text);
          localStorage.setItem("rc_bottom_text", bottom_text);
        }
        if (partial.logo_url) localStorage.setItem("rc_logo", partial.logo_url);
        window.dispatchEvent(new Event("rc_settings_updated"));
      } catch {}
      return next;
    });
  }, []);

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, refresh }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used within SettingsProvider");
  return ctx;
}
