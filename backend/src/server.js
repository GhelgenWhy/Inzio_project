// server.js
import "dotenv/config";
import express from "express";

const app = express();

function toSnippet(text, max = 200) {
    if (!text) return "";
    const clean = text
        .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
        .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
        .replace(/[#*_>`]/g, "")
        .replace(/\s+/g, " ")
        .trim();
    return clean.length > max ? clean.slice(0, max).trimEnd() + "…" : clean;
}

function toSearchResult(item, index) {
    return {
        position: item.position ?? index + 1,
        title: toSnippet(item.title, 120) || "without title",
        description: toSnippet(item.description, 200),
        url: item.url ?? "",
    };
}

app.get("/api/search", async (req, res) => {
    const query = req.query.query;
    try {
        const FCres = await fetch("https://api.firecrawl.dev/v2/search", {
            method: "POST",
            headers: {
                Authorization: `Bearer ${process.env.FIRECRAWL_API_KEY}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ query: query, limit: 5 }),
        });

        if (!FCres.ok) {
            const err = await FCres.json().catch(() => ({}));
            throw new Error(`Firecrawl ${FCres.status}: ${err.error ?? FCres.statusText}`);
        }

        const json = await FCres.json();
        const raw = json?.data;
        const results = Array.isArray(raw) ? raw : (raw?.web ?? []);

        res.json({ items: results.map(toSearchResult) });
    } catch (err) {
        console.error(err);
        res.status(500).json({ items: [], error: "Internal error" });
    }
});

app.listen(3000, () => console.log("http://localhost:3000"));

// server.js
