import {FallbackImage} from "@/components/image-404";
import type {FeaturedImage} from "@/components/types/type";

export default function FeaturedImage({ image }: { image?: FeaturedImage }) {
    if (!image) return null;

    return (
        <figure className="mb-16 -mx-4 md:mx-0">
            <div className="overflow-hidden rounded-none md:rounded-2xl">
                <FallbackImage
                    src={image.url}
                    alt={image.alt_text || 'Featured image'}
                    width={1200}
                    height={600}
                    className="w-full h-[50vh] md:h-[60vh] object-cover"
                    priority
                    fallbackSrc="https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1200&h=600&fit=crop"
                />
            </div>
            {image.caption && (
                <figcaption className="mt-4 text-center text-sm text-neutral-500 italic">
                    {image.caption}
                </figcaption>
            )}
        </figure>
    );
}
