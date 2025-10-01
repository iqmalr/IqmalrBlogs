import Link from "next/link";
import {Badge} from "@/components/ui/badge";
import {Tag} from "@/components/types/type";

export default function TagList({ tags }: { tags: Tag[] }) {
    if (tags.length === 0) return null;

    return (
        <div className="flex flex-wrap gap-2 mb-8">
            {tags.map((tag) => (
                <Link key={tag.id} href={`/tags/${tag.slug}`}>
                    <Badge
                        variant="outline"
                        className="border-neutral-200 text-neutral-600 hover:bg-neutral-50 transition-colors"
                    >
                        {tag.name}
                    </Badge>
                </Link>
            ))}
        </div>
    );
}