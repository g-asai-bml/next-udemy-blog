import { prisma } from "@/lib/prisma";
import { Post } from "@/types/post";

export type PostListItem = {
  id: string;
  title: string;
  published: boolean;
  updatedAt: Date;
};

export type PostDetail = {
  id: string;
  title: string;
  content: string;
  topImage: string;
  author: string;
  published: boolean;
  createdAt: string;
  updatedAt: string;
};

export async function getOwnPosts(userId: string): Promise<PostListItem[]> {
  return await prisma.post.findMany({
    where: {
      authorId: userId,
    },
    select: {
      id: true,
      title: true,
      published: true,
      updatedAt: true,
    },
    orderBy: {
      updatedAt: "desc",
    },
  });
}

export async function getOwnPost(userId: string, postId: string): Promise<Post> {
  return await prisma.post.findFirst({
    where: {
      AND: [{ authorId: userId }, { id: postId }],
    },
    select: {
      id: true,
      title: true,
      content: true,
      topImage: true,
      author: true,
      published: true,
      createdAt: true,
      updatedAt: true,
    },
  });
}
