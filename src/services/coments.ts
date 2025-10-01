// src/services/comments.ts
import axios from "axios";
import { Comment } from "@/components/types/type";

export async function fetchComments(articleId: string, perPage = 10): Promise<Comment[]> {
    const res = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL}/articles/${articleId}/comments?per_page=${perPage}`
    );
    return res.data.data; // Laravel paginator return { data, meta, links }
}
