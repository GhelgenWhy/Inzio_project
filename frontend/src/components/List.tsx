import ListItem from "./ListItem";
import type { SearchResult } from "../types/cardTypes";

interface ResultsListProps {
    items: SearchResult[];
    error: string | null;
    hasSearched: boolean;
}

export default function List({ items = [], hasSearched, error }: ResultsListProps) {
    if (error) return <p className="error">{error}</p>;
    if (!hasSearched) return null;
    if (items.length === 0) return <p>No results found.</p>;

    return (
        <ol>
            {items.map((item) => (
                <ListItem key={item.url} item={item} />
            ))}
        </ol>
    );
}
