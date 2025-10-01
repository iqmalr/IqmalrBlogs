import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar";
import {Author} from "@/components/types/type";

export default function AuthorBio({ author }: { author: Author }) {
    return (
        <div className="border-t border-neutral-100 pt-12 mt-16">
            <div className="flex items-start gap-6">
                <Avatar className="h-20 w-20">
                    {author.avatar_url ? (
                        <AvatarImage src={author.avatar_url} alt={author.name} />
                    ) : (
                        <AvatarFallback className="bg-neutral-100 text-neutral-600 text-lg">
                            {author.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                    )}
                </Avatar>
                <div className="flex-1">
                    <h3 className="text-xl font-medium text-neutral-900 mb-2">{author.name}</h3>
                    {author.bio && (
                        <p className="text-neutral-600 leading-relaxed mb-4">{author.bio}</p>
                    )}
                    {author.username && (
                        <p className="text-sm text-neutral-500">@{author.username}</p>
                    )}
                </div>
            </div>
        </div>
    );
}