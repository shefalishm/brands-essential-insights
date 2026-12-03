export function headingText(value: string) {
  return value.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[*_`]/g, "").trim();
}
export function headingId(value: string) {
  return headingText(value).toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-");
}
export function articleHeadings(body: string) {
  return [...body.matchAll(/^## (.+)$/gm)].map((match) => ({ text: headingText(match[1]), id: headingId(match[1]) }));
}
