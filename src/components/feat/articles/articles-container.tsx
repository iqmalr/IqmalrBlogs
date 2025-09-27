"use client";
import {ArticlesPresentational} from "@/components/feat/articles/articles-presentational";
import {useArticles} from "@/hooks/useArticles";

export function ArticlesContainer() {

    const { articles, loading, error } = useArticles();

    return (
        <ArticlesPresentational
            articles={articles}
            loading={loading}
            error={error}
        />
    );
}
