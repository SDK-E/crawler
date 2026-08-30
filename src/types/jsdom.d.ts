declare global {
  interface Element {
    getAttribute(name: string): string | null;
    textContent: string | null;
  }

  interface Document {
    querySelector(selectors: string): Element | null;
    querySelectorAll(selectors: string): NodeListOf<Element>;
    body: HTMLElement | null;
    documentElement: HTMLElement;
  }

  interface HTMLElement extends Element {
    innerHTML: string;
  }

  interface HTMLAnchorElement extends Element {
    href: string;
  }

  interface NodeListOf<T> extends Array<T> {
    [index: number]: T;
  }
}

declare module "jsdom" {
  interface Window {
    document: Document;
  }

  interface Document {
    querySelector(selectors: string): Element | null;
    querySelectorAll(selectors: string): NodeListOf<Element>;
    body: HTMLElement | null;
    documentElement: HTMLElement;
  }

  interface Element {
    getAttribute(name: string): string | null;
    textContent: string | null;
  }

  interface NodeListOf<T> extends Array<T> {
    [index: number]: T;
  }

  interface JSDOMOptions {
    url?: string;
    referrer?: string;
    contentType?: string;
    includeNodeLocations?: boolean;
    storageQuota?: number;
    runScripts?: "dangerously" | "outside-only" | "none";
    pretendToBeVisual?: boolean;
    resources?: "usable" | "auto" | string;
    beforeParse?(window: Window): void;
    urlTransform?(url: string): string;
  }

  interface JSDOMResult {
    window: Window;
    document: Document;
  }

  interface JSDOMStatic {
    new (html?: string, options?: JSDOMOptions): JSDOMResult;
  }

  const JSDOM: JSDOMStatic;
  export default JSDOM;
  export { JSDOM };
}

declare module "jsdom/lib/api.js" {
  export { JSDOM } from "jsdom";
}
