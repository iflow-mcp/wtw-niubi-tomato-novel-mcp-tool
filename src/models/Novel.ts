export interface Novel {
  id: string;
  title: string;
  category: string;
  description?: string;
  coverUrl?: string;
  authorId: string;
  status: "draft" | "published" | "completed";
  totalWords: number;
  totalChapters: number;
  createdAt: Date;
  updatedAt: Date;
}