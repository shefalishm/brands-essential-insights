import assert from "node:assert/strict";
import test from "node:test";
import fs from "node:fs";
import matter from "gray-matter";
import { articleHeadings, headingId } from "../lib/article-headings.ts";

const directory = new URL("../content/", import.meta.url);
const articles = fs.readdirSync(directory).filter((name) => name.endsWith(".mdx")).map((name) => ({ slug: name.slice(0, -4), ...matter(fs.readFileSync(new URL(name, directory), "utf8")) }));

test("article contents creates usable anchors from formatted headings", () => {
  assert.equal(headingId("Compare **SEO & AEO**: what's next?"), "compare-seo-and-aeo-whats-next");
  assert.deepEqual(articleHeadings("## A [useful link](/library)\n\nParagraph\n### A detail"), [{ text: "A useful link", id: "a-useful-link" }]);
});

test("every article has unique nonempty contents anchors", () => {
  for (const article of articles) {
    const ids = articleHeadings(article.content).map(({ id }) => id);
    assert.ok(ids.length > 0 && ids.every(Boolean), article.slug);
    assert.equal(ids.length, new Set(ids).size, article.slug);
  }
});

test("article links and related destinations resolve to real articles", () => {
  const slugs = new Set(articles.map(({ slug }) => slug));
  for (const article of articles) {
    for (const match of article.content.matchAll(/\]\(\/insights\/([^)/#]+)(?:#[^)]*)?\)/g)) assert.ok(slugs.has(match[1]), `${article.slug}: ${match[1]}`);
    for (const related of article.data.relatedSlugs ?? []) assert.ok(slugs.has(related), `${article.slug}: ${related}`);
  }
});

test("published articles remain standalone and do not cite the retired Google AI page", () => {
  for (const article of articles) {
    assert.equal(article.data.standalone, true, article.slug);
    assert.ok(!article.content.includes("The detailed implementation playbook for"), article.slug);
    assert.ok(!article.content.includes("/search/docs/appearance/ai-features"), article.slug);
  }
});
