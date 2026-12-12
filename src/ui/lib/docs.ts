import DOCS_PAGES from "./docs-pages.json";

export const DOCS_URL = "https://github.com/ShaluSSH/ShaluSSH";

export type DocsPage = keyof typeof DOCS_PAGES;

/** Full URL for ShaluSSH documentation/repository on GitHub. */
export function docsUrl(page: DocsPage = "home"): string {
  void page;
  return DOCS_URL;
}

export { DOCS_PAGES };
