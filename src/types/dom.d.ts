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
