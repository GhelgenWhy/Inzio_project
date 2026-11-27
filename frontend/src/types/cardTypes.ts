// cardTypes.ts
export interface SearchResult {
    position: number;
    title: string;
    description: string;
    url: string;
}

export interface ListItemProps {
    item: SearchResult;
}
