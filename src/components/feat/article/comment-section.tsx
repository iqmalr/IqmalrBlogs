// import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
// import {formatDate} from "@/utils/format-date";
// import {Badge} from "@/components/ui/badge";
// import {Button} from "@/components/ui/button";
// import {Comment} from "@/components/types/type";
//
// export default function CommentsSection({ comments, allowComments }: { comments: Comment[], allowComments: boolean }) {
//     if (!allowComments || comments.length === 0) return null;
//
//     return (
//         <section className="mt-24 pt-16 border-t border-neutral-100">
//             <h2 className="text-2xl font-light text-neutral-900 mb-12">
//                 Comments ({comments.length})
//             </h2>
//             <div className="space-y-8">
//                 {comments.map((comment) => (
//                     <div key={comment.id} className="flex gap-4">
//                         <Avatar className="h-10 w-10">
//                             {comment.author.avatar_url ? (
//                                 <AvatarImage src={comment.author.avatar_url} alt={comment.author.name} />
//                             ) : (
//                                 <AvatarFallback className="bg-neutral-100 text-neutral-600">
//                                     {comment.author.name.charAt(0).toUpperCase()}
//                                 </AvatarFallback>
//                             )}
//                         </Avatar>
//                         <div className="flex-1">
//                             <div className="flex items-center gap-3 mb-2">
//                                 <span className="font-medium text-neutral-900">{comment.author.name}</span>
//                                 <span className="text-sm text-neutral-500">
//                                     {formatDate(comment.created_at)}
//                                 </span>
//                                 {comment.status !== 'approved' && (
//                                     <Badge variant="outline" className="text-xs">
//                                         {comment.status}
//                                     </Badge>
//                                 )}
//                             </div>
//                             <p className="text-neutral-700 leading-relaxed">{comment.content}</p>
//                             {comment.reply_count > 0 && (
//                                 <Button variant="ghost" size="sm" className="mt-2 p-0 h-auto text-sm text-neutral-500 hover:text-neutral-700">
//                                     {comment.reply_count} {comment.reply_count === 1 ? 'reply' : 'replies'}
//                                 </Button>
//                             )}
//                         </div>
//                     </div>
//                 ))}
//             </div>
//         </section>
//     );
// }


"use client";

import { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { formatDate } from "@/utils/format-date";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Comment } from "@/components/types/type";
import {fetchComments} from "@/services/coments";

interface CommentsSectionProps {
    articleId: string;
    allowComments: boolean;
}

export default function CommentsSection({ articleId, allowComments }: CommentsSectionProps) {
    const [comments, setComments] = useState<Comment[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!allowComments) return;
        fetchComments(articleId)
            .then((data) => setComments(data))
            .finally(() => setLoading(false));
    }, [articleId, allowComments]);

    if (!allowComments) return null;

    if (loading) {
        return <p className="text-neutral-500">Loading comments...</p>;
    }

    if (comments.length === 0) {
        return <p className="text-neutral-500">No comments yet.</p>;
    }

    return (
        <section className="mt-24 pt-16 border-t border-neutral-100">
            <h2 className="text-2xl font-light text-neutral-900 mb-12">
                Comments ({comments.length})
            </h2>
            <div className="space-y-8">
                {comments.map((comment) => (
                    <div key={comment.id} className="flex gap-4">
                        <Avatar className="h-10 w-10">
                            {comment.author?.avatar_url ? (
                                <AvatarImage src={comment.author.avatar_url} alt={comment.author.name} />
                            ) : (
                                <AvatarFallback className="bg-neutral-100 text-neutral-600">
                                    {comment.author?.name?.charAt(0).toUpperCase() || "?"}
                                </AvatarFallback>
                            )}
                        </Avatar>
                        <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                <span className="font-medium text-neutral-900">
                  {comment.author?.name || comment.author_name}
                </span>
                                <span className="text-sm text-neutral-500">{formatDate(comment.created_at)}</span>
                                {comment.status !== "approved" && (
                                    <Badge variant="outline" className="text-xs">
                                        {comment.status}
                                    </Badge>
                                )}
                            </div>
                            <p className="text-neutral-700 leading-relaxed">{comment.content}</p>
                            {comment.reply_count > 0 && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="mt-2 p-0 h-auto text-sm text-neutral-500 hover:text-neutral-700"
                                >
                                    {comment.reply_count} {comment.reply_count === 1 ? "reply" : "replies"}
                                </Button>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
