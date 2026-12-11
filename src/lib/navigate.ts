/** Sends the browser to a URL (e.g. a mailto: draft). A separate module so tests can mock it. */
export function navigateTo(url: string): void {
  window.location.href = url;
}
