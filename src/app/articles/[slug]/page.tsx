import { notFound } from "next/navigation";
import { Metadata } from "next";
import { fetchArticle } from "@/services/articles";
import ArticleDetailPage from "@/components/pages/article-detail-page";
import {generateArticleSchema} from "@/utils/article-schema";

interface Props {
    params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const article = await fetchArticle(slug);

    if (!article) return {};

    console.log(process.env.NEXT_PUBLIC_API_URL);

    return {
        title: article.seo?.meta_title || article.title,
        description: article.seo?.meta_description || article.excerpt,
        alternates: {
            canonical: `${process.env.NEXT_PUBLIC_API_URL}/articles/${article.slug}`,
        },
    };
}

export default async function Page({ params }: Props) {
    const { slug } = await params;
    const article = await fetchArticle(slug);

    if (!article) {
        notFound();
    }

    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const jsonLd = generateArticleSchema(article, siteUrl);

    return <ArticleDetailPage article={article} jsonLd={jsonLd} />;
}