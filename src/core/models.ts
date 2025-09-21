
export type Post = {
    id: string;          
    title: string;
    content: string;
    authorId: string | null;
    tags: string[];
    status: string;
    upvotes: number;
    downvotes: number;
    createdAt: Date;
    updatedAt: Date;
}