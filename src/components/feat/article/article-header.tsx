import Link from "next/link";
import {ArrowLeft, Clock, Eye, Share2} from "lucide-react";
import {Badge} from "@/components/ui/badge";
import {formatDate} from "@/utils/format-date";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {Button} from "@/components/ui/button";
import {Author, Category, FeaturedImage, Media, RelatedArticle, SEO, Tag} from "@/components/types/type";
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
export default function ArticleHeader({ article }: { article: Article }) {
    return (
        <header className="mb-16">
            <nav className="mb-8">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm text-neutral-600 hover:text-neutral-900 transition-colors"
                >
                    <ArrowLeft size={16} />
                    Back to home
                </Link>
            </nav>

            <div className="space-y-6">
                <div className="flex items-center gap-3">
                    <Badge
                        variant="outline"
                        className="border-neutral-200 text-neutral-600 bg-transparent"
                    >
                        {article.category.name}
                    </Badge>
                    <span className="text-neutral-400">•</span>
                    <time
                        dateTime={article.published_at}
                        className="text-sm text-neutral-600"
                    >
                        {formatDate(article.published_at)}
                    </time>
                </div>

                <h1 className="text-4xl md:text-5xl lg:text-6xl font-light leading-tight text-neutral-900 max-w-4xl">
                    {article.title}
                </h1>

                {article.excerpt && (
                    <p className="text-xl leading-relaxed text-neutral-600 max-w-3xl font-light">
                        {article.excerpt}
                    </p>
                )}

                <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
                    <div className="flex items-center gap-4">
                        <Avatar className="h-12 w-12">
                            {article.author.avatar_url ? (
                                <AvatarImage src={article.author.avatar_url} alt={article.author.name} />
                            ) : (
                                <AvatarFallback className="bg-neutral-100 text-neutral-600">
                                    {article.author.name.charAt(0).toUpperCase()}
                                </AvatarFallback>
                            )}
                        </Avatar>
                        <div>
                            <p className="font-medium text-neutral-900">{article.author.name}</p>
                            <div className="flex items-center gap-4 text-sm text-neutral-500">
                                <span className="flex items-center gap-1">
                                    <Clock size={14} />
                                    {article.reading_time_minutes} min read
                                </span>
                                <span className="flex items-center gap-1">
                                    <Eye size={14} />
                                    {article.view_count.toLocaleString()}
                                </span>
                            </div>
                        </div>
                    </div>

                    <Button
                        variant="outline"
                        size="sm"
                        className="border-neutral-200 hover:bg-neutral-50"
                    >
                        <Share2 size={16} />
                        Share
                    </Button>
                </div>
            </div>
        </header>
    );
}