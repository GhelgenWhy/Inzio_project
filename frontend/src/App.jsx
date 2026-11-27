// App.jsx
import axios from "axios";
import { useState } from "react";
import "./App.css";
import { mock_data } from "./mock/mockListData";
import List from "./components/List";
import { buildExportPayload, buildFileName, downloadJson } from "./utils/searchExport";

export default function App() {
    const [query, setQuery] = useState("");
    const [hasSearched, setHasSearched] = useState(false);
    const [error, setError] = useState(null);
    const [items, setItems] = useState([]);

    async function search() {
        try {
            const { data } = await axios.get("/api/search", { params: { query: query } });
            setItems(data.items);
            setHasSearched(true);
        } catch (err) {
            setItems([]);
            setHasSearched(true);
            setError(err instanceof Error ? err.message : "Request failed");
            console.error(err);
        }
    }

    const canDownload = hasSearched && Array.isArray(items) && items.length > 0;

    function downloadResults() {
        const payload = buildExportPayload(items, query);
        downloadJson(payload, buildFileName(query));
    }

    return (
        <>
            <section id="center">
                <h1>Searching app</h1>
                <div className="row">
                    <input
                        className="q_input"
                        type="text"
                        placeholder="input query"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                    <button onClick={search}>🔍</button>
                    {canDownload && (
                        <button onClick={downloadResults}>Download JSON</button>
                    )}
                </div>
                <List items={items} hasSearched={hasSearched} error={error}></List>
            </section>
        </>
    );
}
