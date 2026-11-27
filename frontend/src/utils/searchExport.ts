// searchExport.ts
import type { SearchResult } from "../types/cardTypes";

export interface SearchExportPayload {
    query: string;
    downloadedAt: string;
    count: number;
    items: SearchResult[];
}

export function buildExportPayload(
    items: SearchResult[] | undefined | null,
    query: string,
): SearchExportPayload {
    const safeItems = Array.isArray(items) ? items : [];
    return {
        query: query ?? "",
        downloadedAt: new Date().toISOString(),
        count: safeItems.length,
        items: safeItems,
    };
}

export function buildFileName(query: string, date: Date = new Date()): string {
    const slug =
        (query ?? "")
            .toLowerCase()
            .replace(/[^a-zа-яё0-9]+/gi, "-")
            .replace(/^-+|-+$/g, "")
            .slice(0, 40) || "results";
    const day = date.toISOString().slice(0, 10);
    return `inzio-search-${slug}-${day}.json`;
}

export function downloadJson(payload: unknown, fileName: string): void {
    const text = JSON.stringify(payload, null, 2) ?? "null";
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);

    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = fileName;
    anchor.rel = "noopener";
    anchor.style.display = "none";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    setTimeout(() => URL.revokeObjectURL(url), 0);
}
