export interface Chapter {
  id: string;
  novelId: string;
  title: string;
  content: string;
  wordCount?: number;
  chapterNumber?: number;
  status: "draft" | "checked" | "published";
  originalityScore?: number;
  publishTime?: Date;
  createdAt: Date;
  updatedAt: Date;
}