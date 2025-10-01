"use client";
import {ArticlesView} from "@/components/feat/articles/articles-view";
import {useArticles} from "@/hooks/useArticles";

export function ArticlesSection() {

    const { articles, loading, error } = useArticles();

    return (
        <ArticlesView
            articles={articles}
            loading={loading}
            error={error}
        />
    );
}
