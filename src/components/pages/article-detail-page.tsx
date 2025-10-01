import { renderRichText } from "@/utils/render-rich-text";
import ArticleHeader from "@/components/feat/article/article-header";
import FeaturedImage from "@/components/feat/article/featured-image";
import TagList from "@/components/feat/article/tag-list";
import AuthorBio from "@/components/feat/article/author-bio";
import CommentsSection from "@/components/feat/article/comment-section";
import RelatedArticles from "@/components/feat/article/related-articles";
import {Article, ArticleSchema} from "@/components/types/type";
import JsonLd from "@/utils/json-ld";

interface ArticleDetailPageProps {
    article: Article;
    jsonLd: ArticleSchema;
}

export default function ArticleDetailPage({ article, jsonLd }: ArticleDetailPageProps) {
    return (
        <>
            <JsonLd id="ld-json-article" data={jsonLd} />

            <div className="min-h-screen bg-white">
                <div className="max-w-4xl mx-auto px-6 py-12">
                    <ArticleHeader article={article} />
                    <FeaturedImage image={article.featured_image} />

                    <main className="prose prose-lg prose-neutral max-w-none">
                        <div
                            className="leading-relaxed text-neutral-700"
                            dangerouslySetInnerHTML={{
                                __html: renderRichText(article.content),
                            }}
                        />
                    </main>

                    <TagList tags={article.tags} />
                    <AuthorBio author={article.author} />
                    {/*<CommentsSection*/}
                    {/*    comments={article.comments}*/}
                    {/*    allowComments={article.allow_comments}*/}
                    {/*/>*/}
                    <CommentsSection
                        articleId={article.slug} // bisa juga pake article.uuid
                        allowComments={article.allow_comments}
                    />
                    <RelatedArticles articles={article.related_articles} />
                </div>
            </div>
        </>
    );
}