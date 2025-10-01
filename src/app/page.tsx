import type {Metadata} from "next";
import Script from "next/script";
import {HomePage} from "@/components/pages";

export const metadata: Metadata = {
    title: "Blog Dev Terkini",
    description:
        "Temukan artikel terbaik seputar pengembangan web, tips & trik, dan teknologi terkini untuk mengasah skill development Anda.",
    alternates: {
        canonical: "/",
    },
};

export default function Home() {
    const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: "Iqmalr Blogs",
        url: siteUrl,
        potentialAction: {
            "@type": "SearchAction",
            target: `${siteUrl}/search?q={search_term_string}`,
            "query-input": "required name=search_term_string",
        },
    };

    return (
        <>
            <Script id="ld-json-website" type="application/ld+json"
                    dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd)}}/>
            <HomePage/>
        </>
    );
}
