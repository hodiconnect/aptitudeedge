"use client";
import { useEffect } from "react";

// Discourages copying of study material and questions on student pages: blocks text selection,
// copy/cut, the right-click menu, dragging text and Ctrl/Cmd + C, X, A. Form fields keep working.
// A browser cannot prevent screenshots or photos of the screen; this only stops casual copying.
const editable = (t: EventTarget | null) => t instanceof HTMLElement && (t.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(t.tagName));

export function NoCopy({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const block = (e: Event) => { if (!editable(e.target)) e.preventDefault(); };
    const keys = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && ["c", "x", "a"].includes(e.key.toLowerCase()) && !editable(e.target)) e.preventDefault();
    };
    const evs = ["copy", "cut", "contextmenu", "dragstart", "selectstart"] as const;
    evs.forEach((n) => document.addEventListener(n, block));
    document.addEventListener("keydown", keys);
    return () => { evs.forEach((n) => document.removeEventListener(n, block)); document.removeEventListener("keydown", keys); };
  }, []);
  return <div className="select-none [&_input]:select-text [&_textarea]:select-text">{children}</div>;
}
