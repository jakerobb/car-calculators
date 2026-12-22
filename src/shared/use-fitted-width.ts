import {CSSProperties, useCallback, useState} from "react";

/**
 * How wide a drawing can be: `width`, or less where there isn't room for that, as on a phone. The element around the
 * drawing gets `ref` and `style`.
 */
export function useFittedWidth(width: number) {
  const [available, setAvailable] = useState(Infinity);

  const ref = useCallback((element: HTMLDivElement) => {
    // The observer only calls back after the page has been painted once.
    setAvailable(element.getBoundingClientRect().width);
    const observer = new ResizeObserver(([entry]) => setAvailable(entry.contentRect.width));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const style: CSSProperties = {width, maxWidth: "100%"};
  return {ref, style, fittedWidth: Math.min(width, available)};
}
