// What the page around the app calls. See "How a page uses it" in the README.
import {StrictMode, type ComponentType} from "react";
import {createRoot} from "react-dom/client";

const views: Record<string, () => Promise<ComponentType>> = {
  "speed-and-gearing": async () => (await import("@/speed-and-gearing")).SpeedAndGearingCalculator,
  "track-fuel-economy": async () => (await import("@/track-fuel-economy")).default,
  "wheel-and-tire-size": async () => (await import("@/wheel-and-tire-size")).WheelAndTireSizeCalculator,
};

// Filled in by vite.config.ts. The development server adds styles to the page itself.
const stylesheet = "__STYLESHEET__";

function loadStylesheet(): Promise<void> {
  if (import.meta.env.DEV) return Promise.resolve();
  const href = new URL(stylesheet, import.meta.url).href;
  if ([...document.styleSheets].some((sheet) => sheet.href === href)) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.onload = () => resolve();
    link.onerror = () => {
      link.remove();
      reject(new Error(`Could not load ${href}`));
    };
    document.head.append(link);
  });
}

/** Draws a calculator inside `element`. Resolves, once it's there, to a function that removes it. */
export async function mount(element: HTMLElement, view: string): Promise<() => void> {
  if (!Object.hasOwn(views, view)) throw new Error(`There is no calculator called "${view}"`);
  const [View] = await Promise.all([views[view](), loadStylesheet()]);
  const root = createRoot(element);
  root.render(<StrictMode><View/></StrictMode>);
  return () => root.unmount();
}
