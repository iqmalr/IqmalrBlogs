import { Article } from "@/components/types/type";

export function generateArticleSchema(article: Article, siteUrl: string) {
    return {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: article.title,
        description: article.excerpt,
        author: {
            "@type": "Person",
            name: article.author.name,
            ...(article.author.bio && { description: article.author.bio }),
            ...(article.author.username && { additionalName: article.author.username }),
        },
        publisher: {
            "@type": "Organization",
            name: "Your Site Name",
            url: siteUrl,
        },
        mainEntityOfPage: {
            "@type": "WebPage",
            "@id": `${siteUrl}/articles/${article.slug}`,
        },
        datePublished: article.published_at,
        dateModified: article.updated_at,
        articleSection: article.category.name,
        keywords: article.tags.map((tag) => tag.name),
        url: `${siteUrl}/articles/${article.slug}`,
        wordCount: article.content.length,
        timeRequired: `PT${article.reading_time_minutes}M`,
        ...(article.featured_image && {
            image: {
                "@type": "ImageObject",
                url: article.featured_image.url,
                caption: article.featured_image.caption,
                description: article.featured_image.alt_text,
            },
        }),
        interactionStatistic: [
            {
                "@type": "InteractionCounter",
                interactionType: "https://schema.org/ReadAction",
                userInteractionCount: article.view_count,
            },
            {
                "@type": "InteractionCounter",
                interactionType: "https://schema.org/LikeAction",
                userInteractionCount: article.like_count,
            },
            {
                "@type": "InteractionCounter",
                interactionType: "https://schema.org/CommentAction",
                userInteractionCount: article.comment_count,
            },
        ],
        about: {
            "@type": "Thing",
            name: article.category.name,
        },
    };
}
