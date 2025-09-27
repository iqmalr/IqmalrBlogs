import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { Article } from "@/components/types/article-types";

type Props = {
    articles: Article[];
    loading: boolean;
    error: string | null;
};

export function ArticlesPresentational({ articles, loading, error }: Props) {
    if (loading) return <p>Sedang memuat...</p>;
    if (error) return <p className="text-red-500">{error}</p>;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
                <Card key={article.id} className="flex flex-col h-full">
                    <CardHeader>
                        <div className="flex justify-between items-start mb-2">
                            <Badge variant="secondary">{article.category.name}</Badge>
                            <span className="text-sm text-muted-foreground">
                {new Date(article.published_at).toLocaleDateString("id-ID", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                })}
              </span>
                        </div>
                        <CardTitle className="line-clamp-2">
                            <Link href={`/articles/${article.slug}`} className="hover:text-primary">
                                {article.title}
                            </Link>
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col">
                        <CardDescription className="flex-1 mb-4">{article.excerpt}</CardDescription>
                        <Button variant="ghost" className="self-start px-0" asChild>
                            <Link href={`/articles/${article.slug}`}>Baca Selengkapnya →</Link>
                        </Button>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
