import type { Article } from "@/components/types/type";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

export async function fetchArticle(slug: string): Promise<Article | null> {
    try {
        const res = await fetch(`${API_URL}/articles/${slug}`, {
            cache: "no-store", // biar ga ke-cache Next.js
        });

        if (!res.ok) return null;

        const json = await res.json();
        return json.data as Article;
    } catch (err) {
        console.error("Error fetchArticle:", err);
        return null;
    }
}

export async function fetchArticles(): Promise<Article[]> {
    try {
        const res = await fetch(`${API_URL}/articles`, {
            cache: "no-store",
        });

        if (!res.ok) return [];

        const json = await res.json();
        return json.data as Article[];
    } catch (err) {
        console.error("Error fetchArticles:", err);
        return [];
    }
}
