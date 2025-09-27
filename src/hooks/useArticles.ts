"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { Article } from "@/components/types/article-types";

export function useArticles() {
    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchArticles = async () => {
            try {
                const res = await axios.get("http://127.0.0.1:8000/api/articles");
                setArticles(res.data.data);
            } catch {
                setError("Gagal memuat artikel");
            } finally {
                setLoading(false);
            }
        };

        fetchArticles();
    }, []);

    return { articles, loading, error };
}
