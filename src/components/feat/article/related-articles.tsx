import Link from "next/link";
import {FallbackImage} from "@/components/image-404";
import {Badge} from "@/components/ui/badge";
import {Eye, Heart} from "lucide-react";
import {RelatedArticle} from "@/components/types/type";

export default function RelatedArticles({ articles }: { articles: RelatedArticle[] }) {
    if (articles.length === 0) return null;

    return (
        <section className="mt-24 pt-16 border-t border-neutral-100">
            <h2 className="text-2xl font-light text-neutral-900 mb-12">Related Articles</h2>
            <div className="grid md:grid-cols-2 gap-12">
                {articles.slice(0, 4).map((article) => (
                    <Link
                        key={article.id}
                        href={`/articles/${article.slug}`}
                        className="group block"
                    >
                        <article className="space-y-4">
                            {article.featured_image && (
                                <div className="overflow-hidden rounded-xl">
                                    <FallbackImage
                                        src={article.featured_image.url}
                                        alt={article.featured_image.alt_text || 'Article image'}
                                        width={400}
                                        height={250}
                                        className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-105"
                                        fallbackSrc="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=400&h=250&fit=crop"
                                    />
                                </div>
                            )}
                            <div className="space-y-3">
                                <div className="flex items-center gap-2">
                                    <Badge variant="outline" className="text-xs">
                                        {article.category.name}
                                    </Badge>
                                    <span className="text-xs text-neutral-500">
                                        {article.reading_time_minutes} min read
                                    </span>
                                </div>
                                <h3 className="text-xl font-medium leading-tight text-neutral-900 group-hover:text-neutral-600 transition-colors">
                                    {article.title}
                                </h3>
                                <p className="text-neutral-600 leading-relaxed">
                                    {article.excerpt}
                                </p>
                                <div className="flex items-center justify-between text-sm text-neutral-500">
                                    <span>By {article.author.name}</span>
                                    <div className="flex items-center gap-4">
                                        <span className="flex items-center gap-1">
                                            <Eye size={12} />
                                            {article.view_count}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <Heart size={12} />
                                            {article.like_count}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </article>
                    </Link>
                ))}
            </div>
        </section>
    );
}
