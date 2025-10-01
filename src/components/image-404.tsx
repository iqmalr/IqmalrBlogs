'use client'
import { useState, useEffect } from 'react';
import Image from 'next/image';

export function FallbackImage({
                                  src,
                                  alt,
                                  width,
                                  height,
                                  className,
                                  fallbackSrc,
                                  priority,
                              }: {
    src: string;
    alt: string;
    width: number;
    height: number;
    className?: string;
    fallbackSrc: string;
    priority?: boolean;
}) {
    const [imgSrc, setImgSrc] = useState(src);
    const [error, setError] = useState(false);

    useEffect(() => {
        setImgSrc(src);
        setError(false);
    }, [src]);

    return (
        <Image
            src={error ? fallbackSrc : imgSrc}
            alt={alt}
            width={width}
            height={height}
            className={className}
            priority={priority}
            onError={() => setError(true)}
        />
    );
}
