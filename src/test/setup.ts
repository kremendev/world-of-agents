import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// jsdom has no canvas. Returning null sends drawing code down its "no context" path quietly
// instead of printing "Not implemented: HTMLCanvasElement.prototype.getContext" in every test.
vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);

// jsdom has no matchMedia either. Every query reports "no match"; a test that needs reduced motion
// replaces window.matchMedia itself.
window.matchMedia = (query: string) =>
  ({
    matches: false,
    media: query,
    onchange: null,
    addEventListener: () => {},
    removeEventListener: () => {},
    addListener: () => {},
    removeListener: () => {},
    dispatchEvent: () => false,
  }) as MediaQueryList;

// Tests load no stylesheet, so to jsdom (28 and later) every span is inline, and Testing Library then drops the space
// at its start: "Copy<span class="sr-only"> the message</span>" is named "Copythe message". Our CSS makes those spans
// boxes of their own (absolute, or in a flex row), and Edge names them right (checked 24 Dec 2026). This says so here.
const spans = document.createElement('style');
spans.textContent = 'span { display: block }';
document.head.append(spans);
