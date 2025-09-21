"use client";

//components
import PostThumbnailCard from "@/components/post-thumbnail-card";

//types
import { Post } from "@/core/models";


const mockPosts: Post[] = [
{
  id: "1",
  title: "Introduction to Ilaw",
  content: "In this post, we introduce the motivations behind Project Ilaw.",
  authorId: "admin",
  tags: ["introduction", "project-ilaw"],
  status: "published",
  upvotes: 100,
  downvotes: 5,
  createdAt: new Date("2023-01-01T10:00:00Z"),
  updatedAt: new Date("2023-01-01T10:00:00Z"),
},
{
  id: "2",
  title: "New Features in Upcoming Release",
  content: "Detailed description of the upcoming features and improvements.",
  authorId: "editor",
  tags: ["features", "release"],
  status: "draft",
  upvotes: 20,
  downvotes: 3,
  createdAt: new Date("2023-02-01T12:00:00Z"),
  updatedAt: new Date("2023-02-02T12:00:00Z"),
}
]

export default function Home() {
  return (
    <div className="flex w-full px-6 min-h-screen flex-col items-center justify-between p-24">
      <header className="flex flex-col items-center">
        <h1 className="text-4xl font-bold mb-4">Welcome to Project Ilaw</h1>
        <p className="text-lg text-center max-w-2xl">
          Ilawan ang dilim. Labanan ang korupsiyon.
        </p>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center w-full px-20 text-center">
        {
          mockPosts.map(post => (
            <PostThumbnailCard key={post.id} post={post} />
          ))
        }
      </main>
    </div>
  );
}


