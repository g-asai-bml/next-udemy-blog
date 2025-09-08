export type Post = {
  id: string;
  title: string;
  content: string;
  topImage: string | undefined;
  createdAt: Date;
  published: boolean;
  author: {
    name: string;
  };
};

export type PostCardProps = { post: Post };
