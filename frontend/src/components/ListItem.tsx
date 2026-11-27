import type { ListItemProps } from "../types/cardTypes";

export default function listItem({ item }: ListItemProps) {
    return (
        <div className="card">
            <h1>{item.title}</h1>
            <h3>{item.description}</h3>
            <a href={item.url}>Link</a>
        </div>
    );
}
