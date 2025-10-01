export type Author = {
    id: number;
    name: string;
    username?: string;
    avatar_url?: string;
    bio?: string;
};

export type Category = {
    id: number;
    name: string;
    slug: string;
    description?: string;
};

export type Tag = {
    id: number;
    name: string;
    slug: string;
    color: string;
};

export type FeaturedImage = {
    id: number;
    url: string;
    alt_text: string;
    caption?: string;
};

export type Media = {
    id: number;
    url: string;
    alt_text: string;
    caption?: string;
    sort_order: number;
    is_featured: number;
};

export type SEO = {
    meta_title?: string;
    meta_description?: string;
    meta_keywords?: string;
    og_title?: string;
    og_description?: string;
    og_image?: string;
    twitter_title?: string;
    twitter_description?: string;
    twitter_image?: string;
};

export type Comment = {
    id: number;
    uuid: string;
    content: string;
    status: string;
    created_at: string;
    updated_at: string;
    author: Author;
    replies: Comment[];
    reply_count: number;
};

export type RelatedArticle = {
    id: number;
    uuid: string;
    title: string;
    slug: string;
    excerpt: string;
    status: string;
    visibility: string;
    is_featured: boolean;
    is_sticky: boolean;
    view_count: number;
    like_count: number;
    comment_count: number;
    reading_time_minutes: number;
    published_at: string;
    author: Author;
    category: Category;
    featured_image?: FeaturedImage;
    tags: Tag[];
    url: string;
    web_url: string;
};

export type Article = {
    id: number;
    uuid: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    status: string;
    visibility: string;
    is_featured: boolean;
    is_sticky: boolean;
    allow_comments: boolean;
    view_count: number;
    like_count: number;
    comment_count: number;
    reading_time_minutes: number;
    published_at: string;
    created_at: string;
    updated_at: string;
    author: Author;
    category: Category;
    featured_image?: FeaturedImage;
    tags: Tag[];
    media: Media[];
    seo: SEO;
    comments: Comment[];
    related_articles: RelatedArticle[];
    url: string;
    web_url: string;
};

export interface ArticleSchema {
    "@context": "https://schema.org";
    "@type": "Article";
    headline: string;
    description: string;
    author: {
        "@type": "Person";
        name: string;
        description?: string;
        additionalName?: string;
    };
    publisher: {
        "@type": "Organization";
        name: string;
        url: string;
    };
    mainEntityOfPage: {
        "@type": "WebPage";
        "@id": string;
    };
    datePublished: string; // ISO 8601
    dateModified: string;  // ISO 8601
    articleSection: string;
    keywords: string[];
    url: string;
    wordCount: number;
    timeRequired: string; // e.g., "PT5M"

    image?: {
        "@type": "ImageObject";
        url: string;
        caption?: string;
        description?: string;
    };

    interactionStatistic: {
        "@type": "InteractionCounter";
        interactionType:
            | "https://schema.org/ReadAction"
            | "https://schema.org/LikeAction"
            | "https://schema.org/CommentAction";
        userInteractionCount: number;
    }[];

    about: {
        "@type": "Thing";
        name: string;
    };
}

