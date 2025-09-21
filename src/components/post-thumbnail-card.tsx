"use client";
import { Post } from "@/core/models";
import { atom, useAtom} from "jotai";

interface PostThumbnailCardProps {
    post: Post;
}

export default function PostThumbnailCard({ post }: { post: Post }) {
    return (
        <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow w-full max-w-md bg-white dark:bg-gray-800">
            <h2 className="text-xl font-semibold mb-2 text-gray-900 dark:text-gray-100">{post.title}</h2>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
                {post.content.length > 100 ? post.content.slice(0, 100) + "..." : post.content}
            </p>
            <div className="text-sm text-gray-500 dark:text-gray-400">
                <span>Upvotes: {post.upvotes}</span> | <span>Downvotes: {post.downvotes}</span>
            </div>
        </div>
    )
}