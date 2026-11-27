// snippet.test.js — unit tests for the pure cleaning/mapping helpers.
import { test } from "node:test";
import assert from "node:assert/strict";
import { toSnippet, toSearchResult } from "./server.js";

test("toSnippet: strips markdown images", () => {
    assert.equal(toSnippet("![alt](https://x/a.png) Text"), "Text");
});

test("toSnippet: strips inline images glued to link text", () => {
    // Known limitation: the leading list dash is NOT stripped (it is not in the
    // character class of server.js), so "- Test Your Vocabulary" is expected today.
    assert.equal(
        toSnippet("- [![](https://api.merriam-webster.com/x.webp)Test Your Vocabulary](https://y)"),
        "- Test Your Vocabulary",
    );
});

test("toSnippet: unwraps links into their text", () => {
    assert.equal(toSnippet("[Buy](https://shop) now"), "Buy now");
});

test("toSnippet: removes #*_>` markdown characters", () => {
    assert.equal(toSnippet("**bold** _it_ # h > q `code`"), "bold it h q code");
});

test("toSnippet: collapses newlines and repeated whitespace", () => {
    assert.equal(toSnippet("a\n\n   b\t c"), "a b c");
});

test("toSnippet: leaves text shorter than the limit untouched", () => {
    assert.equal(toSnippet("short", 10), "short");
});

test("toSnippet: truncates long text and appends an ellipsis", () => {
    assert.equal(toSnippet("x".repeat(50), 10), "xxxxxxxxxx…");
});

test("toSnippet: is safe on empty values", () => {
    assert.equal(toSnippet(undefined), "");
    assert.equal(toSnippet(null), "");
    assert.equal(toSnippet(""), "");
});

test("toSearchResult: maps fields and cleans description", () => {
    const out = toSearchResult(
        { url: "https://a", title: "T", description: "![x](i.png) **d**", position: 7 },
        0,
    );
    assert.deepEqual(out, { position: 7, title: "T", description: "d", url: "https://a" });
});

test("toSearchResult: falls back to index + 1 for position", () => {
    assert.equal(toSearchResult({ url: "u" }, 2).position, 3);
});

test("toSearchResult: falls back to a default title", () => {
    assert.equal(toSearchResult({ url: "u" }, 0).title, "without title");
});

test("toSearchResult: falls back to an empty url", () => {
    assert.equal(toSearchResult({ title: "T" }, 0).url, "");
});

test("toSearchResult: truncates title at 120 characters", () => {
    const out = toSearchResult({ title: "y".repeat(200) }, 0);
    assert.equal(out.title, "y".repeat(120) + "…");
});

test("toSearchResult: truncates description at 200 characters", () => {
    const out = toSearchResult({ description: "z".repeat(300) }, 0);
    assert.equal(out.description, "z".repeat(200) + "…");
});
