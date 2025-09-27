export type Article = {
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
    created_at: string;
    updated_at: string;
    author: {
        id: number;
        name: string;
        username: string | null;
        avatar_url: string;
    };
    category: {
        id: number;
        name: string;
        slug: string;
    };
    featured_image: {
        id: number;
        url: string;
        alt_text: string;
    };
    tags: Array<{
        id: number;
        name: string;
        slug: string;
        color: string;
    }>;
    url: string;
    web_url: string;
};
